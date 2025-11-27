using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace JWTUser.Entities
{
    [Table("USER")]
    public class UserEntity
    {
        [Key]
        public Guid id { get; set; }
        public string userName { get; set; } = string.Empty;
        public string passwordHash { get; set; } = string.Empty;
    }
}
