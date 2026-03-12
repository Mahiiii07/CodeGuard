using CodeGuard.API.Data;
using CodeGuard.API.Models;
using CodeGuard.API.Repositories;
using Microsoft.EntityFrameworkCore;

namespace CodeGuard.API.Services
{
    public class BugService : IBugService
    {
        private readonly IRepository<Bug> _repository;
        private readonly CodeGuardDbContext _context;

        public BugService(IRepository<Bug> repository, CodeGuardDbContext context)
        {
            _repository = repository;
            _context = context;
        }

        public async Task<IEnumerable<Bug>> GetAllAsync()
        {
            return await _context.Bugs
                .Include(b => b.Project)
                .Include(b => b.AssignedToUser)
                .Include(b => b.CreatedByUser)
                .ToListAsync();
        }

        public async Task<Bug?> GetByIdAsync(int id)
        {
            return await _context.Bugs
                .Include(b => b.Project)
                .Include(b => b.AssignedToUser)
                .Include(b => b.CreatedByUser)
                .FirstOrDefaultAsync(b => b.Id == id);
        }

        public async Task<Bug> CreateAsync(Bug bug)
        {
            bug.CreatedDate = DateTime.UtcNow;
            bug.UpdatedDate = DateTime.UtcNow;
            await _repository.AddAsync(bug);
            await _repository.SaveChangesAsync();
            return bug;
        }

        public async Task UpdateAsync(Bug bug)
        {
            bug.UpdatedDate = DateTime.UtcNow;
            _repository.Update(bug);
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var bug = await _repository.GetByIdAsync(id);
            if (bug != null)
            {
                _repository.Remove(bug);
                await _repository.SaveChangesAsync();
            }
        }
    }
}
