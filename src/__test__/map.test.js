import ErrorRepository from "../map";

const errorRepository = new ErrorRepository();

test('existing error code', () => {
    expect(errorRepository.translate(101)).toBe('Critical error');
    expect(errorRepository.translate(103)).toBe('Database error');
  });

  test('message output:"Unknown error"', () => {
    expect(errorRepository.translate(999)).toBe('Unknown error');
    expect(errorRepository.translate(0)).toBe('Unknown error');
  })