using System;
using System.ComponentModel.DataAnnotations.Schema;
using System.Data.Entity;
using System.Linq;

namespace QuizWebAPI.Models
{
	public partial class DBModels : DbContext
	{
		public DBModels()
			: base("name=DBModel")
		{
		}

		public virtual DbSet<Participant> Participants { get; set; }
		public virtual DbSet<Question> Questions { get; set; }

		protected override void OnModelCreating(DbModelBuilder modelBuilder)
		{
			modelBuilder.Entity<Participant>()
				.Property(e => e.Name)
				.IsUnicode(false);

			modelBuilder.Entity<Participant>()
				.Property(e => e.Email)
				.IsFixedLength();

			modelBuilder.Entity<Question>()
				.Property(e => e.Qn)
				.IsUnicode(false);

			modelBuilder.Entity<Question>()
				.Property(e => e.ImageName)
				.IsUnicode(false);
		}
	}
}
