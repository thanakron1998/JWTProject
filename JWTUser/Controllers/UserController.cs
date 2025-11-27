using JWTUser.Entities;
using JWTUser.Models;
using JWTUser.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using Microsoft.IdentityModel.Tokens.Experimental;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace JWTUser.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController(IAuthService authService) : ControllerBase
    {
        public static UserEntity user = new ();

        [HttpPost("register")]
        public async Task<ActionResult<UserEntity>> Register(UserModel request)
        {
            var user = await authService.RegisterAsync(request);
            if (user == null) 
            {
                return BadRequest(new { message = "Username already exist." });
            }

            return Ok();
        }

        [HttpPost("login")]
        public async Task<ActionResult<string>> Login(UserModel request)
        {
            var token = await authService.LoginAsync(request);

            if (token == null)
            {
                return BadRequest(new { message = "Invalid username or password." });
            }

            return Ok(new { token = token });
        }
        [Authorize]
        [HttpGet("validateToken")]
        public IActionResult AuthenticatedOnlyEndpoint()
        {
            return Ok();
        }
    }
}
