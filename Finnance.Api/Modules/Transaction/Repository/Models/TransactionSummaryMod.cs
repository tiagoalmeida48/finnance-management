namespace Finnance.Api.Modules.Transaction.Repository.Models;

public class TransactionSummaryMod
{
    public decimal Income { get; set; }

    public decimal Expense { get; set; }

    public decimal Payable { get; set; }

    public decimal Receivable { get; set; }
}
