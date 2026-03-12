using CodeGuard.API.DTOs;

namespace CodeGuard.API.Services
{
    public interface ICommentService
    {
        Task<IEnumerable<CommentDto>> GetCommentsByBugIdAsync(int bugId);
        Task<CommentDto> CreateCommentAsync(int userId, CommentCreateDto dto);
        Task DeleteCommentAsync(int id);
    }
}
