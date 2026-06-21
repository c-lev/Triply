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
        // var userEntity = new Users
        // {
        //     Id = Guid.NewGuid(),
        //     Name = user.Name,
        //     PhoneOrEmail = user.PhoneOrEmail,

        // };
        // _context.users.Add(userEntity);
        // await _context.SaveChangesAsync();
        // return Ok(userEntity);
        Console.WriteLine(user.Name);
        Console.WriteLine(user.PhoneOrEmail);


        var checkUser = await _context.users
            .AsNoTracking()
            .FirstOrDefaultAsync(u =>
                u.PhoneOrEmail == user.PhoneOrEmail);

        if (checkUser == null)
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

        }
        // return NotFound();
        if (checkUser.Name != user.Name)
        {
            return BadRequest(new
            {
                message = "השם לא תואם למספר הטלפון או לכתובת המייל"
            });
        }
        return Ok(checkUser);
    }




    // GET - לקוח לפי שם וסיסמה
    //     [HttpGet("Users")]
    //     public async Task<ActionResult<Users>> GetUser(string name, string PhoneOrEmail)
    //     {


    //         var user = await _context.users
    //             .AsNoTracking()
    //             .FirstOrDefaultAsync(u =>
    //                 u.PhoneOrEmail == PhoneOrEmail);

    //         if (user == null)
    //         {
    //             var userEntity = new Users
    //         {
    //             Id = Guid.NewGuid(),
    //             Name = user.Name,
    //             PhoneOrEmail = user.PhoneOrEmail,

    //         };
    //         _context.users.Add(userEntity);
    //         await _context.SaveChangesAsync();
    //         return Ok(userEntity);

    //         } 
    //         // return NotFound();
    //         if (user.Name != name)
    //         {
    //             return BadRequest(new
    //             {
    //                 message = "השם לא תואם למספר הטלפון או לכתובת המייל"
    //             });
    //         }
    //         return Ok(user);
    //     }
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










