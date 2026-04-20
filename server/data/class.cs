using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Configuration.Json;



public class all_sites : DbContext
{
    public DBSet<Sites>Sites{Get;Set;}
    public DBSet<Type_site>Type_stie{Get;Set;}
}