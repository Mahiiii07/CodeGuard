using CodeGuard.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CodeGuard.API.Data
{
    public static class DbSeeder
    {
        public static async Task SeedAsync(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<CodeGuardDbContext>();

            // Apply migrations if not applied
            await context.Database.MigrateAsync();

            // Seed Admin User
            if (!context.Users.Any())
            {
                context.Users.Add(new User
                {
                    Name = "Admin User",
                    Email = "admin@codeguard.com",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                    Role = Role.Admin
                });

                await context.SaveChangesAsync();
            }

            // Seed Sample Project
            if (!context.Projects.Any())
            {
                var project = new Project
                {
                    Name = "CodeGuard Initial Release",
                    Description = "The first version of the CodeGuard Bug Tracking System.",
                    CreatedDate = DateTime.UtcNow
                };
                context.Projects.Add(project);
                await context.SaveChangesAsync();

                // Seed Sample Bug
                var adminUser = await context.Users.FirstAsync(u => u.Role == Role.Admin);
                context.Bugs.Add(new Bug
                {
                    Title = "UI glitch on dashboard",
                    Description = "The pie chart overflows on mobile devices.",
                    Priority = Priority.High,
                    Status = Status.Open,
                    ProjectId = project.Id,
                    CreatedByUserId = adminUser.Id,
                    CreatedDate = DateTime.UtcNow,
                    UpdatedDate = DateTime.UtcNow
                });
                
                await context.SaveChangesAsync();
            }
        }
    }
}
