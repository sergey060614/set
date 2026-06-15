import { Team, Character } from "../team.js";

describe("Класс Team", () => {
  let team;

  beforeEach(() => {
    team = new Team();
  });

  describe("Метод add", () => {
    it("должен добавлять нового персонажа в команду", () => {
      const hero = new Character("Артас", 10, 1000);
      team.add(hero);
      expect(team.toArray()).toContainEqual(hero);
      expect(team.toArray().length).toBe(1);
    });

    it("должен выбрасывать ошибку при попытке добавить существующего персонажа", () => {
      const hero = new Character("Артас", 10, 1000);
      team.add(hero);

      const sameNameHero = new Character("Артас", 15, 1200);

      expect(() => {
        team.add(sameNameHero);
      }).toThrowError(`Персонаж с именем 'Артас' уже есть в команде.`);

      expect(team.toArray().length).toBe(1);
    });
  });

  describe("Метод addAll", () => {
    it("должен добавлять нескольких новых персонажей", () => {
      const hero1 = new Character("Артас", 10, 1000);
      const hero2 = new Character("Джайна", 12, 800);

      team.addAll(hero1, hero2);

      expect(team.toArray()).toContainEqual(hero1);
      expect(team.toArray()).toContainEqual(hero2);
      expect(team.toArray().length).toBe(2);
    });

    it("должен выбрасывать ошибку при наличии дубликата в списке добавляемых", () => {
      const hero1 = new Character("Артас", 10, 1000);
      const hero2 = new Character("Джайна", 12, 800);

      team.add(hero1);

      expect(() => {
        team.addAll(hero1, hero2);
      }).toThrowError(`Персонаж с именем 'Артас' уже есть в команде.`);

      expect(team.toArray().length).toBe(1);
      expect(team.toArray()).toContainEqual(hero1);
    });
  });

  describe("Метод toArray", () => {
    it("должен возвращать пустой массив для пустой команды", () => {
      expect(team.toArray()).toEqual([]);
    });

    it("должен возвращать массив с одним персонажем", () => {
      const hero = new Character("Артас", 10, 1000);
      team.add(hero);

      const array = team.toArray();

      expect(Array.isArray(array)).toBe(true);
      expect(array).toContainEqual(hero);
    });
  });
});
