import { M, C } from '@/ui'
import S141 from './s01-line-bundles-on-projective-space'
import S142 from './s02-line-bundles-and-weil-divisors'
import S143 from './s03-effective-cartier-divisors'

export default function Chapter14() {
  return (
    <>
      <p>
        We next describe convenient and powerful ways of working with and classifying{' '}
        <C id="line-bundle">line bundles</C> (<C id="invertible-sheaf">invertible sheaves</C>). We
        begin with a fundamental example, the line bundles <M>{String.raw`\sO(n)`}</M> on{' '}
        <C id="projective-space">projective space</C>, §14.1. We then introduce{' '}
        <C id="weil-divisor">Weil divisors</C> (formal sums of{' '}
        <C id="codimension">codimension</C> 1 subsets), and use them to determine{' '}
        <M>{String.raw`\Pic X`}</M> in a number of circumstances, §14.2. We finally discuss{' '}
        <C id="ideal-sheaf">sheaves of ideals</C> that happen to be invertible (
        <C id="effective-cartier-divisor">effective Cartier divisors</C>), §14.3. A central theme is
        that line bundles are closely related to &ldquo;codimension 1 information&rdquo;.
      </p>

      <S141 />
      <S142 />
      <S143 />
    </>
  )
}
