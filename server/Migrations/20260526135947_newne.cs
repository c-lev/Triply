using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace server.Migrations
{
    /// <inheritdoc />
    public partial class newne : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_detailsOfLtineraries_ltineraries_LtinerarieId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropIndex(
                name: "IX_detailsOfLtineraries_LtinerarieId",
                table: "detailsOfLtineraries");

            migrationBuilder.AddColumn<Guid>(
                name: "LtineraryId",
                table: "detailsOfLtineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_detailsOfLtineraries_LtineraryId",
                table: "detailsOfLtineraries",
                column: "LtineraryId");

            migrationBuilder.AddForeignKey(
                name: "FK_detailsOfLtineraries_ltineraries_LtineraryId",
                table: "detailsOfLtineraries",
                column: "LtineraryId",
                principalTable: "ltineraries",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_detailsOfLtineraries_ltineraries_LtineraryId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropIndex(
                name: "IX_detailsOfLtineraries_LtineraryId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "LtineraryId",
                table: "detailsOfLtineraries");

            migrationBuilder.CreateIndex(
                name: "IX_detailsOfLtineraries_LtinerarieId",
                table: "detailsOfLtineraries",
                column: "LtinerarieId");

            migrationBuilder.AddForeignKey(
                name: "FK_detailsOfLtineraries_ltineraries_LtinerarieId",
                table: "detailsOfLtineraries",
                column: "LtinerarieId",
                principalTable: "ltineraries",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
