using CodeGuard.API.DTOs;

namespace CodeGuard.API.Services
{
    public interface IUserService
    {
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task<UserDto?> GetUserByIdAsync(int id);
        Task<UserDto> CreateUserAsync(UserCreateDto dto);
        Task<UserDto> UpdateUserAsync(int id, UserUpdateDto dto);
        Task DeleteUserAsync(int id);
    }
}
