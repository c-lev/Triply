using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Server.Model;

namespace Server.Data{
public class EreaSeeder
{
    private readonly AllTables _context;

    public EreaSeeder(AllTables context)
    {
        _context = context;
    }
    public async Task SeedFromCsv(string filePath)
    {
        Console.WriteLine("Seeder started");
        
        if (!File.Exists(filePath))
            throw new FileNotFoundException($"File not found: {filePath}");

        var lines = await File.ReadAllLinesAsync(filePath);
        Console.WriteLine($"filepath: {filePath}");

        for (int i = 1; i < lines.Length; i++) // מדלגים על הכותרת
        {
            var parts = lines[i].Split(',');
           

            var erea = new Erea
            {
                EreaName = parts[0].Trim(),
                // Location = parts[1].Trim(),
                // AddedDate = DateTime.UtcNow
            };

            if (!_context.ereas.Any(s => s.EreaName == erea.EreaName))
            {
                _context.ereas.Add(erea);
            }
        }

        await _context.SaveChangesAsync();
    }
}
}