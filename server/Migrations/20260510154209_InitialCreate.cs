using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace server.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "detailsOfLtineraries",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Time = table.Column<int>(type: "int", nullable: false),
                    Place = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_detailsOfLtineraries", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "startDataBases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    TripDuration = table.Column<int>(type: "int", nullable: false),
                    x = table.Column<int>(type: "int", nullable: false),
                    y = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_startDataBases", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ltineraries",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DateTime = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DetailsOfLtineraryId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ltineraries", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ltineraries_detailsOfLtineraries_DetailsOfLtineraryId",
                        column: x => x.DetailsOfLtineraryId,
                        principalTable: "detailsOfLtineraries",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "sites",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    SiteName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    x = table.Column<int>(type: "int", nullable: false),
                    y = table.Column<int>(type: "int", nullable: false),
                    DetailsOfLtineraryId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_sites", x => x.Id);
                    table.ForeignKey(
                        name: "FK_sites_detailsOfLtineraries_DetailsOfLtineraryId",
                        column: x => x.DetailsOfLtineraryId,
                        principalTable: "detailsOfLtineraries",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "types",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TypeName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    StartDataBaseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_types", x => x.Id);
                    table.ForeignKey(
                        name: "FK_types_startDataBases_StartDataBaseId",
                        column: x => x.StartDataBaseId,
                        principalTable: "startDataBases",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "users",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LtineraryId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    StartDataBaseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_users", x => x.Id);
                    table.ForeignKey(
                        name: "FK_users_ltineraries_LtineraryId",
                        column: x => x.LtineraryId,
                        principalTable: "ltineraries",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_users_startDataBases_StartDataBaseId",
                        column: x => x.StartDataBaseId,
                        principalTable: "startDataBases",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ereas",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    EreaName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SitesId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    StartDataBaseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ereas", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ereas_sites_SitesId",
                        column: x => x.SitesId,
                        principalTable: "sites",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ereas_startDataBases_StartDataBaseId",
                        column: x => x.StartDataBaseId,
                        principalTable: "startDataBases",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "interests",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    InterestsName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SitesId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    StartDataBaseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_interests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_interests_sites_SitesId",
                        column: x => x.SitesId,
                        principalTable: "sites",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_interests_startDataBases_StartDataBaseId",
                        column: x => x.StartDataBaseId,
                        principalTable: "startDataBases",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_ereas_SitesId",
                table: "ereas",
                column: "SitesId");

            migrationBuilder.CreateIndex(
                name: "IX_ereas_StartDataBaseId",
                table: "ereas",
                column: "StartDataBaseId");

            migrationBuilder.CreateIndex(
                name: "IX_interests_SitesId",
                table: "interests",
                column: "SitesId");

            migrationBuilder.CreateIndex(
                name: "IX_interests_StartDataBaseId",
                table: "interests",
                column: "StartDataBaseId");

            migrationBuilder.CreateIndex(
                name: "IX_ltineraries_DetailsOfLtineraryId",
                table: "ltineraries",
                column: "DetailsOfLtineraryId");

            migrationBuilder.CreateIndex(
                name: "IX_sites_DetailsOfLtineraryId",
                table: "sites",
                column: "DetailsOfLtineraryId");

            migrationBuilder.CreateIndex(
                name: "IX_types_StartDataBaseId",
                table: "types",
                column: "StartDataBaseId");

            migrationBuilder.CreateIndex(
                name: "IX_users_LtineraryId",
                table: "users",
                column: "LtineraryId");

            migrationBuilder.CreateIndex(
                name: "IX_users_StartDataBaseId",
                table: "users",
                column: "StartDataBaseId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ereas");

            migrationBuilder.DropTable(
                name: "interests");

            migrationBuilder.DropTable(
                name: "types");

            migrationBuilder.DropTable(
                name: "users");

            migrationBuilder.DropTable(
                name: "sites");

            migrationBuilder.DropTable(
                name: "ltineraries");

            migrationBuilder.DropTable(
                name: "startDataBases");

            migrationBuilder.DropTable(
                name: "detailsOfLtineraries");
        }
    }
}
