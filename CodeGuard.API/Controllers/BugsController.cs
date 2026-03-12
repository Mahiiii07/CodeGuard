using CodeGuard.API.DTOs;
using CodeGuard.API.Models;
using CodeGuard.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace CodeGuard.API.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class BugsController : ControllerBase
    {
        private readonly IBugService _bugService;

        public BugsController(IBugService bugService)
        {
            _bugService = bugService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<BugDto>>> GetBugs()
        {
            var bugs = await _bugService.GetAllAsync();
            return Ok(bugs.Select(b => MapToDto(b)));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<BugDto>> GetBug(int id)
        {
            var bug = await _bugService.GetByIdAsync(id);
            if (bug == null) return NotFound();
            return Ok(MapToDto(bug));
        }

        [HttpPost]
        public async Task<ActionResult<BugDto>> CreateBug(BugCreateDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value!);
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;

            var bug = new Bug
            {
                Title = dto.Title,
                Description = dto.Description,
                Priority = dto.Priority,
                Status = Status.Open,
                ProjectId = dto.ProjectId,
                CreatedByUserId = userId,
                // Restrict assignment to Admin
                AssignedToUserId = (userRole == "Admin") ? dto.AssignedToUserId : null
            };

            var createdBug = await _bugService.CreateAsync(bug);
            return CreatedAtAction(nameof(GetBug), new { id = createdBug.Id }, MapToDto(createdBug));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBug(int id, BugUpdateDto dto)
        {
            var bug = await _bugService.GetByIdAsync(id);
            if (bug == null) return NotFound();

            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;

            // Rule 2: Only developer can update status
            if (bug.Status != dto.Status)
            {
                if (userRole != "Developer")
                {
                    return Forbid("Only developers can update the bug status.");
                }
                bug.Status = dto.Status;
            }

            // Rule 1: Only admin can change assignment
            if (bug.AssignedToUserId != dto.AssignedToUserId)
            {
                if (userRole != "Admin")
                {
                    return Forbid("Only admins can change bug assignment.");
                }
                bug.AssignedToUserId = dto.AssignedToUserId;
            }

            bug.Title = dto.Title;
            bug.Description = dto.Description;
            bug.Priority = dto.Priority;
            bug.ProjectId = dto.ProjectId;

            await _bugService.UpdateAsync(bug);
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteBug(int id)
        {
            await _bugService.DeleteAsync(id);
            return NoContent();
        }

        private static BugDto MapToDto(Bug b) => new BugDto
        {
            Id = b.Id,
            Title = b.Title,
            Description = b.Description,
            Priority = b.Priority,
            Status = b.Status,
            ProjectId = b.ProjectId,
            ProjectName = b.Project?.Name ?? "N/A",
            AssignedToUserId = b.AssignedToUserId,
            AssignedToUserName = b.AssignedToUser?.Name ?? "Unassigned",
            CreatedByUserId = b.CreatedByUserId,
            CreatedByUserName = b.CreatedByUser?.Name ?? "System",
            CreatedDate = b.CreatedDate,
            UpdatedDate = b.UpdatedDate
        };
    }
}
