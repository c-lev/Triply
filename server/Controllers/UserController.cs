using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.Data;
using Server.Model;

[ApiController]
[Route("api/[controller]")]


public class UserController : ControllerBase
{
    private readonly AllTables _context;
    public UserController(AllTables context) => _context = context;

    // POST - יצירת לקוח חדש
    [HttpPost("Users")]
    public async Task<ActionResult<Users>> CreateUser(UsersDTO user)
    {
        var userEntity = new Users
        {
            Id = Guid.NewGuid(),
            Name = user.Name,
            PhoneOrEmail = user.PhoneOrEmail,
           
        };
        _context.users.Add(userEntity);
        await _context.SaveChangesAsync();
        return Ok(userEntity);
        // return CreatedAtAction(nameof(GetUser), new { name = user.Name, Phone = user.Phone, Email = user.Email }, userEntity);
    }




    // GET - לקוח לפי שם וסיסמה
    [HttpGet("{name}/{PhoneOrEmail}")]
    public async Task<ActionResult<Users>> GetUser(string name, string PhoneOrEmail)
    {

        var user = await _context.users
    .AsNoTracking()
    .FirstOrDefaultAsync(u =>
         u.PhoneOrEmail == PhoneOrEmail);
        // var user = await _context.users.FirstOrDefaultAsync(u => u.Name == name && u.PhoneOrEmail == PhoneOrEmail );
        if(user.Name != name){return BadRequest("השם לא תואם את מספר הטלפון או עם כתובת המייל");}
        if (user == null) return NotFound();
        return Ok(user);
    }
}






















// using Microsoft.AspNetCore.Mvc;
// using Microsoft.EntityFrameworkCore;
// using Server.Data;
// using Server.Model;

// [ApiController]
// [Route("api/[controller]")]
// public class UserController : ControllerBase
// {
//     private readonly AllTables _context;
//     public UserController(AllTables context) => _context = context;

//     // POST - יצירת לקוח חדש
//     [HttpPost("Users")]
//     public async Task<ActionResult<Users>> CreateUser(UsersDTO user)
//     {
//         var userEntity = new Users
//         {
//             Id = Guid.NewGuid(),
//             Name = user.Name,
//             PhoneOrEmail = user.PhoneOrEmail,
//         };

//         _context.users.Add(userEntity);
//         await _context.SaveChangesAsync();

//         return Ok(userEntity);
//     }

//     // GET - לקוח לפי שם וטלפון/אימייל
//     [HttpGet("{name}/{phoneOrEmail}")]
//     public async Task<ActionResult<Users>> GetUser(string name, string phoneOrEmail)
//     {
//         var user = await _context.users
//             .FirstOrDefaultAsync(u =>
//                 u.Name == name &&
//                 u.PhoneOrEmail == phoneOrEmail);

//         if (user == null)
//             return NotFound();

//         return Ok(user);
//     }
// }










