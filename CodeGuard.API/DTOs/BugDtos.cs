using CodeGuard.API.Models;
using System.ComponentModel.DataAnnotations;

namespace CodeGuard.API.DTOs
{
    public class BugDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public Priority Priority { get; set; }
        public Status Status { get; set; }
        
        public int ProjectId { get; set; }
        public string ProjectName { get; set; } = string.Empty;
        
        public int? AssignedToUserId { get; set; }
        public string? AssignedToUserName { get; set; }
        
        public int CreatedByUserId { get; set; }
        public string CreatedByUserName { get; set; } = string.Empty;
        
        public DateTime CreatedDate { get; set; }
        public DateTime UpdatedDate { get; set; }
    }

    public class BugCreateDto
    {
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public Priority Priority { get; set; }
        
        public int ProjectId { get; set; }
        public int? AssignedToUserId { get; set; }
    }

    public class BugUpdateDto
    {
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public Priority Priority { get; set; }
        public Status Status { get; set; }
        
        public int ProjectId { get; set; }
        public int? AssignedToUserId { get; set; }
    }
}
