using JWTUser.Entities;
using JWTUser.Models;

namespace JWTUser.Services
{
    public interface IAuthService
    {
        Task<UserEntity?> RegisterAsync(UserModel request);
        Task<string?> LoginAsync(UserModel request);
    }
}
