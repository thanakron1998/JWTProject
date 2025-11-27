using Microsoft.EntityFrameworkCore;
using JWTUser.Entities;

namespace JWTUser.Data
{
    public class UserDbContext(DbContextOptions<UserDbContext> options) : DbContext(options)
    {
        public DbSet<UserEntity> Users { get; set; }
    }
}
