import S271 from './s01-introduction'
import S272 from './s02-preliminary-facts'
import S273 from './s03-twenty-seven-lines'
import S274 from './s04-blown-up-plane'

export default function Chapter27() {
  return (
    <>
      <p>
        This topic is placed in Chapter 27 for purely numerological reasons. As a result, it invokes
        one fact that we will only meet in a later chapter: Castelnuovo&rsquo;s Criterion
        (Theorem 29.7.1) is used in the proof of Proposition 27.4.1. This is a feature rather than a
        bug: you needn&rsquo;t read the details of the later chapters in order to enjoy this one. In
        fact, you should probably read this many chapters earlier, taking key facts as &ldquo;black
        boxes&rdquo;, to appreciate the value of seemingly technical definitions and theorems before
        you learn about them in detail. This topic is a fitting conclusion to an energetic
        introduction to algebraic geometry, even if you do not earlier cover everything needed to
        justify all details.
      </p>

      <S271 />
      <S272 />
      <S273 />
      <S274 />
    </>
  )
}
