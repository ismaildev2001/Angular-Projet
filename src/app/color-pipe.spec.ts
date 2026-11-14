import { ColorPipe } from './color-pipe';

describe('ColorPipe', () => {
  const pipe = new ColorPipe();

  it('returns red above 10 characters', () => {
    expect(pipe.transform('a'.repeat(11))).toBe('red');
  });

  it('returns green up to 10 characters', () => {
    expect(pipe.transform('a'.repeat(10))).toBe('green');
  });
});
