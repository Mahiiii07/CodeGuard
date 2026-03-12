using CodeGuard.API.Data;
using CodeGuard.API.DTOs;
using CodeGuard.API.Models;
using CodeGuard.API.Repositories;
using Microsoft.EntityFrameworkCore;

namespace CodeGuard.API.Services
{
    public class CommentService : ICommentService
    {
        private readonly IRepository<Comment> _commentRepository;
        private readonly CodeGuardDbContext _context;

        public CommentService(IRepository<Comment> commentRepository, CodeGuardDbContext context)
        {
            _commentRepository = commentRepository;
            _context = context;
        }

        public async Task<IEnumerable<CommentDto>> GetCommentsByBugIdAsync(int bugId)
        {
            var comments = await _context.Comments
                .Include(c => c.User)
                .Where(c => c.BugId == bugId)
                .OrderByDescending(c => c.CreatedDate)
                .AsNoTracking()
                .ToListAsync();

            return comments.Select(c => new CommentDto
            {
                Id = c.Id,
                BugId = c.BugId,
                UserId = c.UserId,
                UserName = c.User?.Name ?? string.Empty,
                CommentText = c.CommentText,
                CreatedDate = c.CreatedDate
            });
        }

        public async Task<CommentDto> CreateCommentAsync(int userId, CommentCreateDto dto)
        {
            var comment = new Comment
            {
                BugId = dto.BugId,
                UserId = userId,
                CommentText = dto.CommentText,
                CreatedDate = DateTime.UtcNow
            };

            await _commentRepository.AddAsync(comment);
            await _commentRepository.SaveChangesAsync();

            // Fetch again to include User data
            var savedComment = await _context.Comments
                .Include(c => c.User)
                .FirstOrDefaultAsync(c => c.Id == comment.Id);

            return new CommentDto
            {
                Id = savedComment!.Id,
                BugId = savedComment.BugId,
                UserId = savedComment.UserId,
                UserName = savedComment.User?.Name ?? string.Empty,
                CommentText = savedComment.CommentText,
                CreatedDate = savedComment.CreatedDate
            };
        }

        public async Task DeleteCommentAsync(int id)
        {
            var comment = await _commentRepository.GetByIdAsync(id);
            if (comment != null)
            {
                _commentRepository.Remove(comment);
                await _commentRepository.SaveChangesAsync();
            }
        }
    }
}
