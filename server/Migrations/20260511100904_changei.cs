using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace server.Migrations
{
    /// <inheritdoc />
    public partial class changei : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_detailsOfLtineraries_interests_InterestsId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropIndex(
                name: "IX_detailsOfLtineraries_InterestsId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "InterestsId",
                table: "detailsOfLtineraries");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "InterestsId",
                table: "detailsOfLtineraries",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_detailsOfLtineraries_InterestsId",
                table: "detailsOfLtineraries",
                column: "InterestsId");

            migrationBuilder.AddForeignKey(
                name: "FK_detailsOfLtineraries_interests_InterestsId",
                table: "detailsOfLtineraries",
                column: "InterestsId",
                principalTable: "interests",
                principalColumn: "Id");
        }
    }
}
