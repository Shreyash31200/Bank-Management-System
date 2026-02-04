public class Transaction
{
    public int Id { get; set; }
    public string SenderAccountNumber { get; set; }
    public string ReceiverAccountNumber { get; set; }
    public decimal Amount { get; set; }
    public string TransactionType { get; set; } // "Credit" or "Debit"
    public DateTime TransactionDate { get; set; }
}
