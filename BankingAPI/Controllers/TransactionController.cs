using BankingAPI.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BankingAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TransactionController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TransactionController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("credit")]
        public async Task<IActionResult> Credit(TransactionDto dto)
        {
            var receiverAccount = await _context.Accounts
                .FirstOrDefaultAsync(a => a.AccountNumber == dto.ReceiverAccountNumber);

            if (receiverAccount == null)
                return BadRequest("Receiver account not found");

            var transaction = new Transaction
            {
                SenderAccountNumber = dto.SenderAccountNumber,
                ReceiverAccountNumber = dto.ReceiverAccountNumber,
                Amount = dto.Amount,
                TransactionType = "Credit",
                TransactionDate = DateTime.Now
            };

            _context.Transactions.Add(transaction);
            receiverAccount.Balance += dto.Amount;

            await _context.SaveChangesAsync();
            return Ok("Credit transaction successful");
        }

        [HttpPost("debit")]
        public async Task<IActionResult> Debit(TransactionDto dto)
        {
            var senderAccount = await _context.Accounts
                .FirstOrDefaultAsync(a => a.AccountNumber == dto.SenderAccountNumber);

            if (senderAccount == null)
                return BadRequest("Sender account not found");

            if (senderAccount.Balance < dto.Amount)
                return BadRequest("Insufficient balance");

            var transaction = new Transaction
            {
                SenderAccountNumber = dto.SenderAccountNumber,
                ReceiverAccountNumber = dto.ReceiverAccountNumber,
                Amount = dto.Amount,
                TransactionType = "Debit",
                TransactionDate = DateTime.Now
            };

            _context.Transactions.Add(transaction);
            senderAccount.Balance -= dto.Amount;

            await _context.SaveChangesAsync();
            return Ok("Debit transaction successful");
        }
    }
}
