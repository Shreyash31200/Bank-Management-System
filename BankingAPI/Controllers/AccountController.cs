using BankingAPI.Data;
using BankingAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BankingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AccountController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CreateAccount(Account account)
        {
            var customer = await _context.Customers.FindAsync(account.CustomerId);

            if (customer == null)
            {
                return NotFound("Customer not found.");
            }

            _context.Accounts.Add(account);
            await _context.SaveChangesAsync();

            return Ok("Account created successfully.");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAccount(int id, Account account)
        {
            var existingAccount = await _context.Accounts.FindAsync(id);

            if (existingAccount == null)
            {
                return NotFound("Account not found.");
            }

            existingAccount.AccountNumber = account.AccountNumber;
            existingAccount.AccountType = account.AccountType;
            existingAccount.Balance = account.Balance;
            existingAccount.DateOpened = account.DateOpened;

            await _context.SaveChangesAsync();

            return Ok("Account updated successfully.");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAccount(int id)
        {
            var account = await _context.Accounts.FindAsync(id);

            if (account == null)
            {
                return NotFound("Account not found.");
            }

            _context.Accounts.Remove(account);
            await _context.SaveChangesAsync();

            return Ok("Account deleted successfully.");
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetAccount(int id)
        {
            var account = await _context.Accounts.FindAsync(id);

            if (account == null)
            {
                return NotFound("Account not found.");
            }

            return Ok(account);
        }
        [HttpGet]
public async Task<IActionResult> GetAllCustomers()
{
    var customers = await _context.Customers.ToListAsync();
    
    if (customers == null || customers.Count == 0)
    {
        return NotFound("No customers found.");
    }

    return Ok(customers);
}

    }
}
