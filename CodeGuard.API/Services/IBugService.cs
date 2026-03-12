using CodeGuard.API.Models;

namespace CodeGuard.API.Services
{
    public interface IBugService
    {
        Task<IEnumerable<Bug>> GetAllAsync();
        Task<Bug?> GetByIdAsync(int id);
        Task<Bug> CreateAsync(Bug bug);
        Task UpdateAsync(Bug bug);
        Task DeleteAsync(int id);
    }
}
