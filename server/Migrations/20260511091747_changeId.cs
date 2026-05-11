using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace server.Migrations
{
    /// <inheritdoc />
    public partial class changeId : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ereas_sites_SitesId",
                table: "ereas");

            migrationBuilder.DropForeignKey(
                name: "FK_ereas_startDataBases_StartDataBaseId",
                table: "ereas");

            migrationBuilder.DropForeignKey(
                name: "FK_interests_sites_SitesId",
                table: "interests");

            migrationBuilder.DropForeignKey(
                name: "FK_ltineraries_detailsOfLtineraries_DetailsOfLtineraryId",
                table: "ltineraries");

            migrationBuilder.DropForeignKey(
                name: "FK_sites_detailsOfLtineraries_DetailsOfLtineraryId",
                table: "sites");

            migrationBuilder.DropForeignKey(
                name: "FK_types_startDataBases_StartDataBaseId",
                table: "types");

            migrationBuilder.DropForeignKey(
                name: "FK_users_ltineraries_LtineraryId",
                table: "users");

            migrationBuilder.DropForeignKey(
                name: "FK_users_startDataBases_StartDataBaseId",
                table: "users");

            migrationBuilder.DropIndex(
                name: "IX_sites_DetailsOfLtineraryId",
                table: "sites");

            migrationBuilder.DropIndex(
                name: "IX_ltineraries_DetailsOfLtineraryId",
                table: "ltineraries");

            migrationBuilder.DropPrimaryKey(
                name: "PK_detailsOfLtineraries",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "DetailsOfLtineraryId",
                table: "sites");

            migrationBuilder.DropColumn(
                name: "DetailsOfLtineraryId",
                table: "ltineraries");

            migrationBuilder.RenameColumn(
                name: "StartDataBaseId",
                table: "users",
                newName: "startDataBaseId");

            migrationBuilder.RenameColumn(
                name: "LtineraryId",
                table: "users",
                newName: "ltineraryId");

            migrationBuilder.RenameIndex(
                name: "IX_users_StartDataBaseId",
                table: "users",
                newName: "IX_users_startDataBaseId");

            migrationBuilder.RenameIndex(
                name: "IX_users_LtineraryId",
                table: "users",
                newName: "IX_users_ltineraryId");

            migrationBuilder.RenameColumn(
                name: "StartDataBaseId",
                table: "types",
                newName: "startDataBaseId");

            migrationBuilder.RenameIndex(
                name: "IX_types_StartDataBaseId",
                table: "types",
                newName: "IX_types_startDataBaseId");

            migrationBuilder.RenameColumn(
                name: "y",
                table: "startDataBases",
                newName: "Y");

            migrationBuilder.RenameColumn(
                name: "x",
                table: "startDataBases",
                newName: "X");

            migrationBuilder.RenameColumn(
                name: "y",
                table: "sites",
                newName: "Y");

            migrationBuilder.RenameColumn(
                name: "x",
                table: "sites",
                newName: "X");

            migrationBuilder.RenameColumn(
                name: "SitesId",
                table: "interests",
                newName: "sitesId");

            migrationBuilder.RenameIndex(
                name: "IX_interests_SitesId",
                table: "interests",
                newName: "IX_interests_sitesId");

            migrationBuilder.RenameColumn(
                name: "StartDataBaseId",
                table: "ereas",
                newName: "startDataBaseId");

            migrationBuilder.RenameColumn(
                name: "SitesId",
                table: "ereas",
                newName: "sitesId");

            migrationBuilder.RenameIndex(
                name: "IX_ereas_StartDataBaseId",
                table: "ereas",
                newName: "IX_ereas_startDataBaseId");

            migrationBuilder.RenameIndex(
                name: "IX_ereas_SitesId",
                table: "ereas",
                newName: "IX_ereas_sitesId");

            migrationBuilder.RenameColumn(
                name: "Id",
                table: "detailsOfLtineraries",
                newName: "SiteId");

            migrationBuilder.AlterColumn<Guid>(
                name: "startDataBaseId",
                table: "users",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"),
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier",
                oldNullable: true);

            migrationBuilder.AlterColumn<Guid>(
                name: "ltineraryId",
                table: "users",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"),
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier",
                oldNullable: true);

            migrationBuilder.AlterColumn<Guid>(
                name: "startDataBaseId",
                table: "types",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"),
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier",
                oldNullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "AreaId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "InterestsId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "TypeId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "UserId",
                table: "startDataBases",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "EreaId",
                table: "sites",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "InterestsId",
                table: "sites",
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
                name: "detailsOfLtineraryLtinerarieId",
                table: "ltineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddColumn<Guid>(
                name: "detailsOfLtinerarySiteId",
                table: "ltineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AlterColumn<Guid>(
                name: "sitesId",
                table: "interests",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"),
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier",
                oldNullable: true);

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

            migrationBuilder.AlterColumn<Guid>(
                name: "startDataBaseId",
                table: "ereas",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"),
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier",
                oldNullable: true);

            migrationBuilder.AlterColumn<Guid>(
                name: "sitesId",
                table: "ereas",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"),
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier",
                oldNullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "LtinerarieId",
                table: "detailsOfLtineraries",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.AddPrimaryKey(
                name: "PK_detailsOfLtineraries",
                table: "detailsOfLtineraries",
                columns: new[] { "LtinerarieId", "SiteId" });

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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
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
                name: "IX_sites_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "sites");

            migrationBuilder.DropIndex(
                name: "IX_ltineraries_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "ltineraries");

            migrationBuilder.DropIndex(
                name: "IX_interests_detailsOfLtineraryLtinerarieId_detailsOfLtinerarySiteId",
                table: "interests");

            migrationBuilder.DropPrimaryKey(
                name: "PK_detailsOfLtineraries",
                table: "detailsOfLtineraries");

            migrationBuilder.DropColumn(
                name: "AreaId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "InterestsId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "TypeId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "UserId",
                table: "startDataBases");

            migrationBuilder.DropColumn(
                name: "EreaId",
                table: "sites");

            migrationBuilder.DropColumn(
                name: "InterestsId",
                table: "sites");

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
                name: "detailsOfLtineraryLtinerarieId",
                table: "ltineraries");

            migrationBuilder.DropColumn(
                name: "detailsOfLtinerarySiteId",
                table: "ltineraries");

            migrationBuilder.DropColumn(
                name: "detailsOfLtineraryLtinerarieId",
                table: "interests");

            migrationBuilder.DropColumn(
                name: "detailsOfLtinerarySiteId",
                table: "interests");

            migrationBuilder.DropColumn(
                name: "LtinerarieId",
                table: "detailsOfLtineraries");

            migrationBuilder.RenameColumn(
                name: "startDataBaseId",
                table: "users",
                newName: "StartDataBaseId");

            migrationBuilder.RenameColumn(
                name: "ltineraryId",
                table: "users",
                newName: "LtineraryId");

            migrationBuilder.RenameIndex(
                name: "IX_users_startDataBaseId",
                table: "users",
                newName: "IX_users_StartDataBaseId");

            migrationBuilder.RenameIndex(
                name: "IX_users_ltineraryId",
                table: "users",
                newName: "IX_users_LtineraryId");

            migrationBuilder.RenameColumn(
                name: "startDataBaseId",
                table: "types",
                newName: "StartDataBaseId");

            migrationBuilder.RenameIndex(
                name: "IX_types_startDataBaseId",
                table: "types",
                newName: "IX_types_StartDataBaseId");

            migrationBuilder.RenameColumn(
                name: "Y",
                table: "startDataBases",
                newName: "y");

            migrationBuilder.RenameColumn(
                name: "X",
                table: "startDataBases",
                newName: "x");

            migrationBuilder.RenameColumn(
                name: "Y",
                table: "sites",
                newName: "y");

            migrationBuilder.RenameColumn(
                name: "X",
                table: "sites",
                newName: "x");

            migrationBuilder.RenameColumn(
                name: "sitesId",
                table: "interests",
                newName: "SitesId");

            migrationBuilder.RenameIndex(
                name: "IX_interests_sitesId",
                table: "interests",
                newName: "IX_interests_SitesId");

            migrationBuilder.RenameColumn(
                name: "startDataBaseId",
                table: "ereas",
                newName: "StartDataBaseId");

            migrationBuilder.RenameColumn(
                name: "sitesId",
                table: "ereas",
                newName: "SitesId");

            migrationBuilder.RenameIndex(
                name: "IX_ereas_startDataBaseId",
                table: "ereas",
                newName: "IX_ereas_StartDataBaseId");

            migrationBuilder.RenameIndex(
                name: "IX_ereas_sitesId",
                table: "ereas",
                newName: "IX_ereas_SitesId");

            migrationBuilder.RenameColumn(
                name: "SiteId",
                table: "detailsOfLtineraries",
                newName: "Id");

            migrationBuilder.AlterColumn<Guid>(
                name: "StartDataBaseId",
                table: "users",
                type: "uniqueidentifier",
                nullable: true,
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier");

            migrationBuilder.AlterColumn<Guid>(
                name: "LtineraryId",
                table: "users",
                type: "uniqueidentifier",
                nullable: true,
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier");

            migrationBuilder.AlterColumn<Guid>(
                name: "StartDataBaseId",
                table: "types",
                type: "uniqueidentifier",
                nullable: true,
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier");

            migrationBuilder.AddColumn<Guid>(
                name: "DetailsOfLtineraryId",
                table: "sites",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "DetailsOfLtineraryId",
                table: "ltineraries",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AlterColumn<Guid>(
                name: "SitesId",
                table: "interests",
                type: "uniqueidentifier",
                nullable: true,
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier");

            migrationBuilder.AlterColumn<Guid>(
                name: "StartDataBaseId",
                table: "ereas",
                type: "uniqueidentifier",
                nullable: true,
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier");

            migrationBuilder.AlterColumn<Guid>(
                name: "SitesId",
                table: "ereas",
                type: "uniqueidentifier",
                nullable: true,
                oldClrType: typeof(Guid),
                oldType: "uniqueidentifier");

            migrationBuilder.AddPrimaryKey(
                name: "PK_detailsOfLtineraries",
                table: "detailsOfLtineraries",
                column: "Id");

            migrationBuilder.CreateIndex(
                name: "IX_sites_DetailsOfLtineraryId",
                table: "sites",
                column: "DetailsOfLtineraryId");

            migrationBuilder.CreateIndex(
                name: "IX_ltineraries_DetailsOfLtineraryId",
                table: "ltineraries",
                column: "DetailsOfLtineraryId");

            migrationBuilder.AddForeignKey(
                name: "FK_ereas_sites_SitesId",
                table: "ereas",
                column: "SitesId",
                principalTable: "sites",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ereas_startDataBases_StartDataBaseId",
                table: "ereas",
                column: "StartDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_interests_sites_SitesId",
                table: "interests",
                column: "SitesId",
                principalTable: "sites",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ltineraries_detailsOfLtineraries_DetailsOfLtineraryId",
                table: "ltineraries",
                column: "DetailsOfLtineraryId",
                principalTable: "detailsOfLtineraries",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_sites_detailsOfLtineraries_DetailsOfLtineraryId",
                table: "sites",
                column: "DetailsOfLtineraryId",
                principalTable: "detailsOfLtineraries",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_types_startDataBases_StartDataBaseId",
                table: "types",
                column: "StartDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_users_ltineraries_LtineraryId",
                table: "users",
                column: "LtineraryId",
                principalTable: "ltineraries",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_users_startDataBases_StartDataBaseId",
                table: "users",
                column: "StartDataBaseId",
                principalTable: "startDataBases",
                principalColumn: "Id");
        }
    }
}
