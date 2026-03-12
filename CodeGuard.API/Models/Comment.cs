using System.ComponentModel.DataAnnotations;

namespace CodeGuard.API.Models
{
    public class Comment
    {
        public int Id { get; set; }
        
        public int BugId { get; set; }

        public int UserId { get; set; }

        [Required]
        public string CommentText { get; set; } = string.Empty;

        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public Bug? Bug { get; set; }
        public User? User { get; set; }
    }
}
