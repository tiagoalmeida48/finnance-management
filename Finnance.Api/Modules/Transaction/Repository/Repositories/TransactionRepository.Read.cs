using Dapper;
using Finnance.Api.Modules.Transaction.Domain.Entities;
using Finnance.Api.Modules.Transaction.Repository.Models;
using Finnance.Api.Shared.Utils;
using System.Text;

namespace Finnance.Api.Modules.Transaction.Repository.Repositories;

public partial class TransactionRepository
{
    public List<TransactionEntity> Search(long transaction = 0,
                                          long user = 0,
                                          long account = 0,
                                          long category = 0,
                                          long card = 0,
                                          long installmentGroup = 0,
                                          long recurringGroup = 0,
                                          bool active = false,
                                          int quantity = 0)
    {
        var sb = new StringBuilder();
        var param = new DynamicParameters();

        sb.Append("""SELECT * FROM "transaction" WHERE 1 = 1 """);
        sb.Append(GetTenantClause());
        TenantParams(param);

        if (transaction > 0)
        {
            param.Add("transaction", transaction);
            sb.Append("""AND "transaction" = @transaction """);
        }

        if (user > 0)
        {
            param.Add("user", user);
            sb.Append("""AND "user" = @user """);
        }

        if (account > 0)
        {
            param.Add("account", account);
            sb.Append("AND account = @account ");
        }

        if (category > 0)
        {
            param.Add("category", category);
            sb.Append("AND category = @category ");
        }

        if (card > 0)
        {
            param.Add("card", card);
            sb.Append("AND card = @card ");
        }

        if (installmentGroup > 0)
        {
            param.Add("installmentGroup", installmentGroup);
            sb.Append("AND installment_group = @installmentGroup ");
        }

        if (recurringGroup > 0)
        {
            param.Add("recurringGroup", recurringGroup);
            sb.Append("AND recurring_group = @recurringGroup ");
        }

        if (active)
            sb.Append("AND active = TRUE ");

        sb.Append("ORDER BY payment_date DESC ");

        if (quantity > 0)
        {
            param.Add("quantity", quantity);
            sb.Append("LIMIT @quantity");
        }

        using var con = Conn;
        var model = con.Query<TransactionMod>(sb.ToString(), param).ToList();
        return MapToEntity(model);
    }

    public TransactionEntity GetById(long transaction, long user)
    {
        var param = new DynamicParameters();
        param.Add("transaction", transaction);
        param.Add("user", user);
        TenantParams(param);

        var sql = $"""
            SELECT * FROM "transaction"
            WHERE "transaction" = @transaction AND "user" = @user{GetTenantClause()}
            LIMIT 1
            """;

        using var con = Conn;
        var model = con.Query<TransactionMod>(sql, param).FirstOrDefault();
        return model == null ? null : MapToEntity(model);
    }

    public List<TransactionEntity> GetByIds(List<long> ids, long user)
    {
        var param = new DynamicParameters();
        param.Add("ids", ids);
        param.Add("user", user);
        TenantParams(param);

        var sql = $"""
            SELECT * FROM "transaction"
            WHERE "transaction" = ANY(@ids) AND "user" = @user{GetTenantClause()}
            ORDER BY payment_date DESC
            """;

        using var con = Conn;
        var model = con.Query<TransactionMod>(sql, param).ToList();
        return MapToEntity(model);
    }

    public List<TransactionEntity> GetPaginated(long user, TransactionQuery query, bool sortAsc, string sortField, int limit, int offset)
    {
        var sb = new StringBuilder();
        var param = new DynamicParameters();

        param.Add("user", user);
        TenantParams(param);
        sb.Append("""SELECT * FROM "transaction" WHERE "user" = @user AND active = TRUE """);
        sb.Append(GetTenantClause());

        AppendReadFilters(sb, param, query);

        sb.Append($"ORDER BY {ResolveSortColumn(sortField)} {(sortAsc ? "ASC" : "DESC")} ");

        param.Add("limit", limit <= 0 ? Constants.MaxPageSizeLimit : limit);
        param.Add("offset", offset < 0 ? 0 : offset);
        sb.Append("LIMIT @limit OFFSET @offset");

        using var con = Conn;
        var model = con.Query<TransactionMod>(sb.ToString(), param).ToList();
        return MapToEntity(model);
    }

    public (decimal Income, decimal Expense, decimal Payable, decimal Receivable) GetSummary(long user, TransactionQuery query)
    {
        var sb = new StringBuilder();
        var param = new DynamicParameters();

        param.Add("user", user);
        param.Add("income", Constants.TransactionTypeId.INCOME);
        param.Add("expense", Constants.TransactionTypeId.EXPENSE);
        param.Add("includeCard", IncludesCardPurchases(query));

        sb.Append("""
            SELECT
                COALESCE(SUM(amount) FILTER (WHERE transaction_type = @income AND ((card IS NULL AND paid = TRUE) OR (card IS NOT NULL AND @includeCard))), 0) AS income,
                COALESCE(SUM(amount) FILTER (WHERE transaction_type = @expense AND ((card IS NULL AND paid = TRUE) OR (card IS NOT NULL AND @includeCard))), 0) AS expense,
                COALESCE(SUM(CASE WHEN transaction_type = @expense THEN amount WHEN transaction_type = @income AND card IS NOT NULL THEN -amount ELSE 0 END) FILTER (WHERE paid = FALSE), 0) AS payable,
                COALESCE(SUM(amount) FILTER (WHERE transaction_type = @income AND card IS NULL AND paid = FALSE), 0) AS receivable
            FROM "transaction"
            WHERE "user" = @user AND active = TRUE
            """);
        sb.Append(GetTenantClause());
        TenantParams(param);
        sb.Append(' ');

        AppendReadFilters(sb, param, query);

        using var con = Conn;
        var row = con.QuerySingle<TransactionSummaryMod>(sb.ToString(), param);
        return (row.Income, row.Expense, row.Payable, row.Receivable);
    }

    private static bool IncludesCardPurchases(TransactionQuery query)
    {
        return query.Card > 0
            || query.Invoice > 0
            || query.Category > 0
            || query.PaymentMethod > 0
            || query.OnlyCreditCards
            || query.OnlyInstallments
            || !string.IsNullOrWhiteSpace(query.Search);
    }

    private static readonly HashSet<string> SortableColumns = new(StringComparer.OrdinalIgnoreCase)
    {
        "payment_date", "purchase_date", "amount", "paid", "payment_method", "description", "transaction_type"
    };

    private static string ResolveSortColumn(string sortField)
    {
        return !string.IsNullOrWhiteSpace(sortField) && SortableColumns.Contains(sortField)
            ? sortField.ToLowerInvariant()
            : "payment_date";
    }

    private void AppendReadFilters(StringBuilder sb, DynamicParameters param, TransactionQuery query)
    {
        var periodDate = $"COALESCE((SELECT i.due_date FROM credit_card_invoice i WHERE i.credit_card_invoice = invoice{GetTenantClause("i")}), payment_date)";

        if (query.Account > 0)
        {
            param.Add("account", query.Account);
            sb.Append("AND account = @account ");
        }

        if (query.Category > 0)
        {
            param.Add("category", query.Category);
            sb.Append("AND category = @category ");
        }

        if (query.Card > 0)
        {
            param.Add("card", query.Card);
            sb.Append("AND card = @card ");
        }

        if (query.Invoice > 0)
        {
            param.Add("invoice", query.Invoice);
            sb.Append("AND invoice = @invoice ");
        }

        if (query.TransactionType > 0)
        {
            param.Add("transactionType", query.TransactionType);
            sb.Append("AND transaction_type = @transactionType ");
        }

        if (query.PaymentMethod > 0)
        {
            param.Add("paymentMethod", query.PaymentMethod);
            sb.Append("AND payment_method = @paymentMethod ");
        }

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            param.Add("search", $"%{query.Search.Trim()}%");
            sb.Append("AND description ILIKE @search ");
        }

        if (query.HideCreditCards)
            sb.Append("AND card IS NULL ");

        if (query.OnlyCreditCards)
            sb.Append("AND card IS NOT NULL ");

        if (query.OnlyInstallments)
            sb.Append("AND installment_group IS NOT NULL ");

        if (query.OnlyFixed)
            sb.Append("AND fixed = TRUE ");

        if (query.StartDate.HasValue)
        {
            param.Add("startDate", query.StartDate.Value.Date);
            sb.Append($"AND {periodDate} >= @startDate ");
        }

        if (query.EndDate.HasValue)
        {
            param.Add("endDate", query.EndDate.Value.Date);
            sb.Append($"AND {periodDate} <= @endDate ");
        }

        if (query.IsPaid.HasValue)
        {
            param.Add("isPaid", query.IsPaid.Value);
            sb.Append("AND paid = @isPaid ");
        }
    }

    public List<long> SearchInvoiceIdsByTransactions(List<long> ids, long user)
    {
        var param = new DynamicParameters();
        param.Add("ids", ids);
        param.Add("user", user);
        TenantParams(param);

        var sql = $"""
            SELECT DISTINCT invoice FROM "transaction"
            WHERE "transaction" = ANY(@ids) AND "user" = @user AND invoice IS NOT NULL{GetTenantClause()}
            """;

        using var con = Conn;
        return con.Query<long>(sql, param).ToList();
    }

    public List<long> SearchUnpaidIdsByInvoice(long invoice, long user)
    {
        var param = new DynamicParameters();
        param.Add("invoice", invoice);
        param.Add("user", user);
        TenantParams(param);

        var sql = $"""
            SELECT "transaction" FROM "transaction"
            WHERE invoice = @invoice AND "user" = @user AND active = TRUE AND paid = FALSE{GetTenantClause()}
            """;

        using var con = Conn;
        return con.Query<long>(sql, param).ToList();
    }
}
