import { Module, Controller, Get } from "@nestjs/common";

@Controller()
class AppController {
  @Get()
  index(): string {
    return "node-first-match-nest-express — Nest wins the first match";
  }
}

@Module({
  controllers: [AppController],
})
export class AppModule {}
