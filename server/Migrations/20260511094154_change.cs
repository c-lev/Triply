using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace server.Migrations
{
    /// <inheritdoc />
    public partial class change : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ereas_sites_sitesId",
                table: "ereas");

            migrationBuilder.DropForeignKey(
                name: "FK_ereas_startDataBases_startDataBaseId",
                table: "ereas");

            migrationBuilder.DropForeignKey(
                name: "FK_interests_detailsOfLtineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "interests");

            migrationBuilder.DropForeignKey(
                name: "FK_interests_sites_sitesId",
                table: "interests");

            migrationBuilder.DropForeignKey(
                name: "FK_interests_startDataBases_StartDataBaseId",
                table: "interests");

            migrationBuilder.DropForeignKey(
                name: "FK_ltineraries_detailsOfLtineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "ltineraries");

            migrationBuilder.DropForeignKey(
                name: "FK_sites_detailsOfLtineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "sites");

            migrationBuilder.DropForeignKey(
                name: "FK_types_startDataBases_startDataBaseId",
                table: "types");

            migrationBuilder.DropForeignKey(
                name: "FK_users_ltineraries_ltineraryId",
                table: "users");

            migrationBuilder.DropForeignKey(
                name: "FK_users_startDataBases_startDataBaseId",
                table: "users");

            migrationBuilder.DropIndex(
                name: "IX_users_ltineraryId",
                table: "users");

            migrationBuilder.DropIndex(
                name: "IX_users_startDataBaseId",
                table: "users");

            migrationBuilder.DropIndex(
                name: "IX_types_startDataBaseId",
                table: "types");

            migrationBuilder.DropIndex(
                name: "IX_sites_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "sites");

            migrationBuilder.DropIndex(
                name: "IX_ltineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "ltineraries");

            migrationBuilder.DropIndex(
                name: "IX_interests_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "interests");

            migrationBuilder.DropIndex(
                name: "IX_interests_sitesId",
                table: "interests");

            migrationBuilder.DropIndex(
                name: "IX_interests_StartDataBaseId",
                table: "interests");

            migrationBuilder.DropIndex(
                name: "IX_ereas_sitesId",
                table: "ereas");

            migrationBuilder.DropIndex(
                name: "IX_ereas_startDataBaseId",
                table: "ereas");

            migrationBuilder.DropColumn(
                name: "ltineraryId",
                table: "users");

            migrationBuilder.DropColumn(
                name: "startDataBaseId",
                table: "users");

            migrationBuilder.DropColumn(
                name: "startDataBaseId",
                table: "types");

            migrationBuilder.DropColumn(
                name: "detailsOfLtineraryLtinerarieId",
                table: "sites");

            migrationBuilder.DropColumn(
                name: "detailsOfLtinerarySiteId",
                table: "sites");

            migrationBuilder.DropColumn(
                name: "IdUser",
                table: "ltineraries");

            migrationBuilder.DropColumn(
                name: "StartDataBaseId",
                table: "interests");

            migrationBuilder.DropColumn(
                name: "detailsOfLtineraryLtinerarieId",
                table: "interests");

            migrationBuilder.DropColumn(
                name: "detailsOfLtinerarySiteId",
                table: "interests");

            migrationBuilder.DropColumn(
                name: "sitesId",
                table: "interests");

            migrationBuilder.DropColumn(
                name: "sitesId",
                table: "ereas");

            migrationBuilder.DropColumn(
                name: "startDataBaseId",
                table: "ereas");

            migrationBuilder.RenameColumn(
                name: "detailsOfLtinerarySiteId",
                table: "ltineraries",
                newName: "UsersId");

            migrationBuilder.RenameColumn(
                name: "detailsOfLtineraryLtinerarieId",
                table: "ltineraries",
                newName: "UserId");

            migrationBuilder.AddColumn<Guid>(
                name: "AreasId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "TypesId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "UsersId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "InterestsId",
                table: "detailsOfLtineraries",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "LtinerariesId",
                table: "detailsOfLtineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "SitesId",
                table: "detailsOfLtineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_startDataBases_AreasId",
                table: "startDataBases",
                column: "AreasId");

            migrationBuilder.CreateIndex(
                name: "IX_startDataBases_InterestsId",
                table: "startDataBases",
                column: "InterestsId");

            migrationBuilder.CreateIndex(
                name: "IX_startDataBases_TypesId",
                table: "startDataBases",
                column: "TypesId");

            migrationBuilder.CreateIndex(
                name: "IX_startDataBases_UsersId",
                table: "startDataBases",
                column: "UsersId");

            migrationBuilder.CreateIndex(
                name: "IX_sites_EreaId",
                table: "sites",
                column: "EreaId");

            migrationBuilder.CreateIndex(
                name: "IX_sites_InterestsId",
                table: "sites",
                column: "InterestsId");

            migrationBuilder.CreateIndex(
                name: "IX_ltineraries_UsersId",
                table: "ltineraries",
                column: "UsersId");

            migrationBuilder.CreateIndex(
                name: "IX_detailsOfLtineraries_InterestsId",
                table: "detailsOfLtineraries",
                column: "InterestsId");

            migrationBuilder.CreateIndex(
                name: "IX_detailsOfLtineraries_LtinerariesId",
                table: "detailsOfLtineraries",
                column: "LtinerariesId");

            migrationBuilder.CreateIndex(
                name: "IX_detailsOfLtineraries_SitesId",
                table: "detailsOfLtineraries",
                column: "SitesId");

            migrationBuilder.AddForeignKey(
                name: "FK_detailsOfLtineraries_interests_InterestsId",
                table: "detailsOfLtineraries",
                column: "InterestsId",
                principalTable: "interests",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_detailsOfLtineraries_ltineraries_LtinerariesId",
                table: "detailsOfLtineraries",
                column: "LtinerariesId",
                principalTable: "ltineraries",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_detailsOfLtineraries_sites_SitesId",
                table: "detailsOfLtineraries",
                column: "SitesId",
                principalTable: "sites",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_ltineraries_users_UsersId",
                table: "ltineraries",
                column: "UsersId",
                principalTable: "users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_sites_ereas_EreaId",
                table: "sites",
                column: "EreaId",
                principalTable: "ereas",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_sites_interests_InterestsId",
                table: "sites",
                column: "InterestsId",
                principalTable: "interests",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_startDataBases_ereas_AreasId",
                table: "startDataBases",
                column: "AreasId",
                principalTable: "ereas",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_startDataBases_interests_InterestsId",
                table: "startDataBases",
                column: "InterestsId",
                principalTable: "interests",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_startDataBases_types_TypesId",
                table: "startDataBases",
                column: "TypesId",
                principalTable: "types",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_startDataBases_users_UsersId",
                table: "startDataBases",
                column: "UsersId",
                principalTable: "users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_detailsOfLtineraries_interests_InterestsId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropForeignKey(
                name: "FK_detailsOfLtineraries_ltineraries_LtinerariesId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropForeignKey(
                name: "FK_detailsOfLtineraries_sites_SitesId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropForeignKey(
                name: "FK_ltineraries_users_UsersId",
                table: "ltineraries");

            migrationBuilder.DropForeignKey(
                name: "FK_sites_ereas_EreaId",
                table: "sites");

            migrationBuilder.DropForeignKey(
                name: "FK_sites_interests_InterestsId",
                table: "sites");

            migrationBuilder.DropForeignKey(
                name: "FK_startDataBases_ereas_AreasId",
                table: "startDataBases");

            migrationBuilder.DropForeignKey(
                name: "FK_startDataBases_interests_InterestsId",
                table: "startDataBases");

            migrationBuilder.DropForeignKey(
                name: "FK_startDataBases_types_TypesId",
                table: "startDataBases");

            migrationBuilder.DropForeignKey(
                name: "FK_startDataBases_users_UsersId",
                table: "startDataBases");

            migrationBuilder.DropIndex(
                name: "IX_startDataBases_AreasId",
                table: "startDataBases");

            migrationBuilder.DropIndex(
                name: "IX_startDataBases_InterestsId",
                table: "startDataBases");

            migrationBuilder.DropIndex(
                name: "IX_startDataBases_TypesId",
                table: "startDataBases");

            migrationBuilder.DropIndex(
                name: "IX_startDataBases_UsersId",
                table: "startDataBases");

            migrationBuilder.DropIndex(
                name: "IX_sites_EreaId",
                table: "sites");

            migrationBuilder.DropIndex(
                name: "IX_sites_InterestsId",
                table: "sites");

            migrationBuilder.DropIndex(
                name: "IX_ltineraries_UsersId",
                table: "ltineraries");

            migrationBuilder.DropIndex(
                name: "IX_detailsOfLtineraries_InterestsId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropIndex(
                name: "IX_detailsOfLtineraries_LtinerariesId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropIndex(
                name: "IX_detailsOfLtineraries_SitesId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "AreasId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "TypesId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "UsersId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "InterestsId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "LtinerariesId",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "SitesId",
                table: "detailsOfLtineraries");

            migrationBuilder.RenameColumn(
                name: "UsersId",
                table: "ltineraries",
                newName: "detailsOfLtinerarySiteId");

            migrationBuilder.RenameColumn(
                name: "UserId",
                table: "ltineraries",
                newName: "detailsOfLtineraryLtinerarieId");

            migrationBuilder.AddColumn<Guid>(
                name: "ltineraryId",
                table: "users",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "startDataBaseId",
                table: "users",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "startDataBaseId",
                table: "types",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "detailsOfLtineraryLtinerarieId",
                table: "sites",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "detailsOfLtinerarySiteId",
                table: "sites",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "IdUser",
                table: "ltineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "StartDataBaseId",
                table: "interests",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "detailsOfLtineraryLtinerarieId",
                table: "interests",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "detailsOfLtinerarySiteId",
                table: "interests",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "sitesId",
                table: "interests",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "sitesId",
                table: "ereas",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "startDataBaseId",
                table: "ereas",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_users_ltineraryId",
                table: "users",
                column: "ltineraryId");

            migrationBuilder.CreateIndex(
                name: "IX_users_startDataBaseId",
                table: "users",
                column: "startDataBaseId");

            migrationBuilder.CreateIndex(
                name: "IX_types_startDataBaseId",
                table: "types",
                column: "startDataBaseId");

            migrationBuilder.CreateIndex(
                name: "IX_sites_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "sites",
                columns: new[] { "detailsOfLtineraryLtinerarieId", "detailsOfLtinerarySiteId" });

            migrationBuilder.CreateIndex(
                name: "IX_ltineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "ltineraries",
                columns: new[] { "detailsOfLtineraryLtinerarieId", "detailsOfLtinerarySiteId" });

            migrationBuilder.CreateIndex(
                name: "IX_interests_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "interests",
                columns: new[] { "detailsOfLtineraryLtinerarieId", "detailsOfLtinerarySiteId" });

            migrationBuilder.CreateIndex(
                name: "IX_interests_sitesId",
                table: "interests",
                column: "sitesId");

            migrationBuilder.CreateIndex(
                name: "IX_interests_StartDataBaseId",
                table: "interests",
                column: "StartDataBaseId");

            migrationBuilder.CreateIndex(
                name: "IX_ereas_sitesId",
                table: "ereas",
                column: "sitesId");

            migrationBuilder.CreateIndex(
                name: "IX_ereas_startDataBaseId",
                table: "ereas",
                column: "startDataBaseId");

            migrationBuilder.AddForeignKey(
                name: "FK_ereas_sites_sitesId",
                table: "ereas",
                column: "sitesId",
                principalTable: "sites",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_ereas_startDataBases_startDataBaseId",
                table: "ereas",
                column: "startDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_interests_detailsOfLtineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "interests",
                columns: new[] { "detailsOfLtineraryLtinerarieId", "detailsOfLtinerarySiteId" },
                principalTable: "detailsOfLtineraries",
                principalColumns: new[] { "LtinerarieId", "SiteId" },
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_interests_sites_sitesId",
                table: "interests",
                column: "sitesId",
                principalTable: "sites",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_interests_startDataBases_StartDataBaseId",
                table: "interests",
                column: "StartDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ltineraries_detailsOfLtineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "ltineraries",
                columns: new[] { "detailsOfLtineraryLtinerarieId", "detailsOfLtinerarySiteId" },
                principalTable: "detailsOfLtineraries",
                principalColumns: new[] { "LtinerarieId", "SiteId" },
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_sites_detailsOfLtineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "sites",
                columns: new[] { "detailsOfLtineraryLtinerarieId", "detailsOfLtinerarySiteId" },
                principalTable: "detailsOfLtineraries",
                principalColumns: new[] { "LtinerarieId", "SiteId" },
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_types_startDataBases_startDataBaseId",
                table: "types",
                column: "startDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_users_ltineraries_ltineraryId",
                table: "users",
                column: "ltineraryId",
                principalTable: "ltineraries",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_users_startDataBases_startDataBaseId",
                table: "users",
                column: "startDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
