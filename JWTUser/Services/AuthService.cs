using JWTUser.Data;
using JWTUser.Entities;
using JWTUser.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace JWTUser.Services
{
    public class AuthService(UserDbContext context, IConfiguration configuration) : IAuthService
    {
        public async Task<string?> LoginAsync(UserModel request)
        {
            var user = await context.Users.FirstOrDefaultAsync(u => u.userName == request.username);
            if (user is null)
            {
                return null;
            }

            if (new PasswordHasher<UserEntity>().VerifyHashedPassword(user, user.passwordHash, request.password) == PasswordVerificationResult.Failed)
            {
                return null;
            }

            return createToken(user);
        }
        public async Task<UserEntity?> RegisterAsync(UserModel request) 
        {
            if (await context.Users.AnyAsync(u => u.userName == request.username))
            {
                return null;
            }

            var user = new UserEntity();
            var hashedPW = new PasswordHasher<UserEntity>().HashPassword(user, request.password);

            user.userName = request.username;
            user.passwordHash = hashedPW;

            context.Add(user);
            await context.SaveChangesAsync();

            return user;
        }
        private string createToken(UserEntity user)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.userName),
                new Claim(ClaimTypes.NameIdentifier, user.id.ToString())
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration.GetValue<string>("AppSettings:Token")!));

            var credetial = new SigningCredentials(key, SecurityAlgorithms.HmacSha512);

            var tokenDescriptor = new JwtSecurityToken(
                issuer: configuration.GetValue<string>("AppSettings:Issuer"),
                audience: configuration.GetValue<string>("AppSettings:Audience"),
                claims: claims,
                expires: DateTime.UtcNow.AddDays(1),
                signingCredentials: credetial
                );

            return new JwtSecurityTokenHandler().WriteToken(tokenDescriptor);
        }
    }
}
