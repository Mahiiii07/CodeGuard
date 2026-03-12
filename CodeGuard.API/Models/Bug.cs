using System.ComponentModel.DataAnnotations;

namespace CodeGuard.API.Models
{
    public class Bug
    {
        public int Id { get; set; }
        
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public Priority Priority { get; set; }
        public Status Status { get; set; }

        // Foreign Keys
        public int ProjectId { get; set; }
        public int? AssignedToUserId { get; set; }
        public int CreatedByUserId { get; set; }

        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedDate { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public Project? Project { get; set; }
        public User? AssignedToUser { get; set; }
        public User? CreatedByUser { get; set; }
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
    }
}
