using System.ComponentModel.DataAnnotations;

namespace CodeGuard.API.DTOs
{
    public class CommentDto
    {
        public int Id { get; set; }
        public int BugId { get; set; }
        public int UserId { get; set; }
        public string UserName { get; set; } = string.Empty;
        public string CommentText { get; set; } = string.Empty;
        public DateTime CreatedDate { get; set; }
    }

    public class CommentCreateDto
    {
        [Required]
        public int BugId { get; set; }

        [Required]
        public string CommentText { get; set; } = string.Empty;
    }
}
