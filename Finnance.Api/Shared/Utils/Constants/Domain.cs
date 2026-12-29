namespace Finnance.Api.Shared.Utils;

public static partial class Constants
{
    public static class TransactionTypeId
    {
        public const long INCOME = 1;
        public const long EXPENSE = 2;
        public const long TRANSFER = 3;
    }

    public static class AccountTypeId
    {
        public const long CHECKING = 1;
        public const long SAVINGS = 2;
        public const long INVESTMENT = 3;
        public const long WALLET = 4;
        public const long OTHER = 5;
    }

    public static class CategoryTypeId
    {
        public const long INCOME = 1;
        public const long EXPENSE = 2;
    }

    public static class PaymentMethodId
    {
        public const long CREDIT = 1;
        public const long DEBIT = 2;
        public const long PIX = 3;
        public const long CASH = 4;
        public const long BILL_PAYMENT = 5;
        public const long TRANSFER = 6;
        public const long OTHER = 7;
    }

    public static class InvoiceStatusId
    {
        public const long OPEN = 1;
        public const long CLOSED = 2;
        public const long PARTIAL = 3;
        public const long PAID = 4;
        public const long OVERDUE = 5;
    }

    public static class SubscriptionStatusId
    {
        public const long ACTIVE = 1;
        public const long LATE = 2;
        public const long CANCELED = 3;
        public const long REFUNDED = 4;
        public const long CHARGEBACK = 5;
    }

    public static class KiwifyEvent
    {
        public const string OrderApproved = "order_approved";
        public const string OrderRefunded = "order_refunded";
        public const string Chargeback = "chargedback";
        public const string ChargebackAlt = "chargeback";
        public const string SubscriptionRenewed = "subscription_renewed";
        public const string SubscriptionLate = "subscription_late";
        public const string SubscriptionCanceled = "subscription_canceled";
    }

    public static class AuditActionId
    {
        public const long INSERT = 1;
        public const long UPDATE = 2;
        public const long DELETE = 3;
        public const long ERROR = 4;
    }

    public static class TransactionDescription
    {
        public const string InvoicePaymentPrefix = "Pgto Fatura";
    }

    public static class GroupType
    {
        public const string Installment = "installment";
        public const string Recurring = "recurring";
    }

    public static class SystemConfigKey
    {
        public const string TetoInss = "teto_inss";
    }

    public const decimal DefaultTetoInss = 1167.89m;

    public const string OpenCycleEndDate = "9999-12-31";
}
