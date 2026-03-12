using CodeGuard.API.DTOs;

namespace CodeGuard.API.Services
{
    public interface IProjectService
    {
        Task<IEnumerable<ProjectDto>> GetAllProjectsAsync();
        Task<ProjectDto?> GetProjectByIdAsync(int id);
        Task<ProjectDto> CreateProjectAsync(ProjectCreateUpdateDto dto);
        Task<ProjectDto> UpdateProjectAsync(int id, ProjectCreateUpdateDto dto);
        Task DeleteProjectAsync(int id);
    }
}
