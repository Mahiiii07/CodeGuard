using CodeGuard.API.DTOs;
using CodeGuard.API.Models;
using CodeGuard.API.Repositories;

namespace CodeGuard.API.Services
{
    public class ProjectService : IProjectService
    {
        private readonly IRepository<Project> _projectRepository;

        public ProjectService(IRepository<Project> projectRepository)
        {
            _projectRepository = projectRepository;
        }

        public async Task<IEnumerable<ProjectDto>> GetAllProjectsAsync()
        {
            var projects = await _projectRepository.GetAllAsync();
            return projects.Select(p => new ProjectDto
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                CreatedDate = p.CreatedDate
            });
        }

        public async Task<ProjectDto?> GetProjectByIdAsync(int id)
        {
            var project = await _projectRepository.GetByIdAsync(id);
            if (project == null) return null;

            return new ProjectDto
            {
                Id = project.Id,
                Name = project.Name,
                Description = project.Description,
                CreatedDate = project.CreatedDate
            };
        }

        public async Task<ProjectDto> CreateProjectAsync(ProjectCreateUpdateDto dto)
        {
            var project = new Project
            {
                Name = dto.Name,
                Description = dto.Description,
                CreatedDate = DateTime.UtcNow
            };

            await _projectRepository.AddAsync(project);
            await _projectRepository.SaveChangesAsync();

            return new ProjectDto
            {
                Id = project.Id,
                Name = project.Name,
                Description = project.Description,
                CreatedDate = project.CreatedDate
            };
        }

        public async Task<ProjectDto> UpdateProjectAsync(int id, ProjectCreateUpdateDto dto)
        {
            var project = await _projectRepository.GetByIdAsync(id);
            if (project == null) throw new Exception("Project not found");

            project.Name = dto.Name;
            project.Description = dto.Description;

            _projectRepository.Update(project);
            await _projectRepository.SaveChangesAsync();

            return new ProjectDto
            {
                Id = project.Id,
                Name = project.Name,
                Description = project.Description,
                CreatedDate = project.CreatedDate
            };
        }

        public async Task DeleteProjectAsync(int id)
        {
            var project = await _projectRepository.GetByIdAsync(id);
            if (project != null)
            {
                _projectRepository.Remove(project);
                await _projectRepository.SaveChangesAsync();
            }
        }
    }
}
