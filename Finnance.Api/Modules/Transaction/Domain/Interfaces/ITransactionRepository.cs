using Finnance.Api.Modules.Common.Domain.Interfaces;
using Finnance.Api.Modules.Transaction.Domain.Entities;

namespace Finnance.Api.Modules.Transaction.Domain.Interfaces;

public interface ITransactionRepository : IBaseRepository<TransactionEntity>
{
    List<TransactionEntity> Search(long transaction = 0,
                                   long user = 0,
                                   long account = 0,
                                   long category = 0,
                                   long card = 0,
                                   long installmentGroup = 0,
                                   long recurringGroup = 0,
                                   bool active = false,
                                   int quantity = 0);

    long Insert(TransactionEntity entity);

    List<long> InsertBatch(IReadOnlyList<TransactionEntity> entities);

    bool UpdateTransaction(TransactionEntity entity);

    TransactionEntity GetById(long transaction, long user);

    List<TransactionEntity> GetByIds(List<long> ids, long user);

    List<TransactionEntity> GetPaginated(long user, TransactionQuery query, bool sortAsc, string sortField, int limit, int offset);

    List<TransactionEntity> GetForGrouping(long user, TransactionQuery query, bool sortAsc, string sortField);

    List<TransactionEntity> GetByGroupIds(List<long> installmentGroups, List<long> recurringGroups, long user);

    (decimal Income, decimal Expense, decimal Payable, decimal Receivable) GetSummary(long user, TransactionQuery query);

    void UpdateInvoiceLink(long transaction, long? invoice, long user);

    List<long> SearchInvoiceIdsByTransactions(List<long> ids, long user);

    List<long> SearchUnpaidIdsByInvoice(long invoice, long user);

    List<long> SearchInvoiceIdsByGroup(long groupId, string groupColumn, long user);

    List<TransactionEntity> SearchByGroup(long groupId, string groupColumn, long user);

    List<TransactionEntity> SearchByGroupFrom(long groupId, string groupColumn, DateTime fromDate, long user);

    List<TransactionEntity> SearchFixedExpensesByYear(int year, long user);

    bool DeleteById(long transaction, long user);

    int DeleteByGroup(long groupId, string groupColumn, long user);

    long? MaxGroupTotal(long installmentGroup, long user);

    void UpdateGroupTotal(long installmentGroup, int totalInstallments, long user);
}
