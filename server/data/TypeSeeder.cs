using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Server.Data;
using Server.Model;

public class TypeSeeder
{
    private readonly AllTables _context;

    public TypeSeeder(AllTables context)
    {
        _context = context;
    }

    public async Task SeedFromCsv(string filePath)
    {
        Console.WriteLine("Seeder started");
        string filePat = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Data/text", "type.csv");
        if (!File.Exists(filePath))
            throw new FileNotFoundException($"File not found: {filePath}");

        var lines = await File.ReadAllLinesAsync(filePath);

        for (int i = 1; i < lines.Length; i++) // מדלגים על הכותרת
        {
            var parts = lines[i].Split(',');
            

            var types = new Types
            {
                TypeName = parts[0].Trim(),
                // Location = parts[1].Trim(),
                // AddedDate = DateTime.UtcNow
            };

            if (!_context.types.Any(s => s.TypeName == types.TypeName ))
            {
                _context.types.Add(types);
            }
        }

        await _context.SaveChangesAsync();
    }
}