using System.ComponentModel.DataAnnotations;

namespace CodeGuard.API.Models
{
    public class User
    {
        public int Id { get; set; }
        
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [MaxLength(150)]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public Role Role { get; set; }

        // Navigation properties
        public ICollection<Bug> AssignedBugs { get; set; } = new List<Bug>();
        public ICollection<Bug> CreatedBugs { get; set; } = new List<Bug>();
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
    }
}
