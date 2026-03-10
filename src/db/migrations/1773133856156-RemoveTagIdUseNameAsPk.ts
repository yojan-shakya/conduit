import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveTagIdUseNameAsPk1773133856156 implements MigrationInterface {
    name = 'RemoveTagIdUseNameAsPk1773133856156'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "article_tag" DROP CONSTRAINT "FK_bbbd0832bdd107597b596d63f69"`);
        await queryRunner.query(`ALTER TABLE "article_tag" RENAME COLUMN "tagId" TO "tagName"`);
        await queryRunner.query(`ALTER TABLE "article_tag" RENAME CONSTRAINT "PK_e76828d7c72a0bfa038cff7fbe8" TO "PK_7c0306521cc7b1b0f22739893b6"`);
        await queryRunner.query(`ALTER TABLE "tag" DROP CONSTRAINT "PK_8e4052373c579afc1471f526760"`);
        await queryRunner.query(`ALTER TABLE "tag" DROP COLUMN "id"`);
        await queryRunner.query(`ALTER TABLE "tag" ADD CONSTRAINT "PK_6a9775008add570dc3e5a0bab7b" PRIMARY KEY ("name")`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP CONSTRAINT "PK_7c0306521cc7b1b0f22739893b6"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD CONSTRAINT "PK_602d4921b27c9a7cb6c095992b4" PRIMARY KEY ("articleId")`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP COLUMN "tagName"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD "tagName" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP CONSTRAINT "PK_602d4921b27c9a7cb6c095992b4"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD CONSTRAINT "PK_7c0306521cc7b1b0f22739893b6" PRIMARY KEY ("articleId", "tagName")`);
        await queryRunner.query(`ALTER TABLE "article" DROP CONSTRAINT "FK_a9c5f4ec6cceb1604b4a3c84c87"`);
        await queryRunner.query(`ALTER TABLE "article" ALTER COLUMN "authorId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email")`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username")`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD CONSTRAINT "FK_99c810da70fcc243206c44ffa0c" FOREIGN KEY ("tagName") REFERENCES "tag"("name") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "article" ADD CONSTRAINT "FK_a9c5f4ec6cceb1604b4a3c84c87" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "article" DROP CONSTRAINT "FK_a9c5f4ec6cceb1604b4a3c84c87"`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP CONSTRAINT "FK_99c810da70fcc243206c44ffa0c"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3"`);
        await queryRunner.query(`ALTER TABLE "article" ALTER COLUMN "authorId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "article" ADD CONSTRAINT "FK_a9c5f4ec6cceb1604b4a3c84c87" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP CONSTRAINT "PK_7c0306521cc7b1b0f22739893b6"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD CONSTRAINT "PK_602d4921b27c9a7cb6c095992b4" PRIMARY KEY ("articleId")`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP COLUMN "tagName"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD "tagName" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "article_tag" DROP CONSTRAINT "PK_602d4921b27c9a7cb6c095992b4"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD CONSTRAINT "PK_7c0306521cc7b1b0f22739893b6" PRIMARY KEY ("tagName", "articleId")`);
        await queryRunner.query(`ALTER TABLE "tag" DROP CONSTRAINT "PK_6a9775008add570dc3e5a0bab7b"`);
        await queryRunner.query(`ALTER TABLE "tag" ADD "id" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "tag" ADD CONSTRAINT "PK_8e4052373c579afc1471f526760" PRIMARY KEY ("id")`);
        await queryRunner.query(`ALTER TABLE "article_tag" RENAME CONSTRAINT "PK_7c0306521cc7b1b0f22739893b6" TO "PK_e76828d7c72a0bfa038cff7fbe8"`);
        await queryRunner.query(`ALTER TABLE "article_tag" RENAME COLUMN "tagName" TO "tagId"`);
        await queryRunner.query(`ALTER TABLE "article_tag" ADD CONSTRAINT "FK_bbbd0832bdd107597b596d63f69" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
