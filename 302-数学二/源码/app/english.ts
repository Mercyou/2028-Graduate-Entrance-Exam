// One English companion per stable lesson and question ID.
export const english:Record<string,string[]>={}
export const names:string[]=[],tips:string[]=[]
function add(name:string,tip:string,rows:string[]){
 const i=names.length
 names.push(name); tips.push(tip)
 rows.forEach((r,j)=>english[i+'-'+j]=r.split('|'))
}
add('Arithmetic','Work inside brackets first. Multiply and divide before adding or subtracting.',[
'Evaluate 7 + 3 × 4.|Multiply first. Add 12 to 7.',
'Evaluate (12 − 4) ÷ 2.|The brackets give 8. Divide by 2.',
'Evaluate −3 + 8.|Move eight places right from −3 on the number line.',
'Evaluate 6 − (−2).|Subtracting a negative adds its opposite.',
'Evaluate 3 − 2 × 5.|Subtract the product 10 from 3.'])
add('Fractions and powers','A fraction is a division. Squaring a number multiplies it by itself.',[
'Add 1/2 and 1/4.|Use a common denominator. Two quarters plus one quarter gives three quarters.',
'Multiply 3/5 by 10.|Divide 10 by 5 and multiply by 3.',
'Evaluate (−4)².|Both factors are negative, so their product is positive.',
'Evaluate −2².|Square 2 first, then apply the minus sign.',
'Evaluate 2³ − 3².|The two powers give 8 and 9. Subtract 9 from 8.'])
add('Linear equations','Use the same operation on both sides to isolate x.',[
'Solve x + 7 = 12 for x.|Subtract 7 from both sides.',
'Solve 3x = 18 for x.|Divide both sides by 3.',
'Solve 3x + 7 = 22 for x.|Subtract 7, then divide by 3.',
'Solve 2(x − 3) = 8 for x.|Divide by 2, then add 3.',
'Solve 5x − 2 = 3x + 6 for x.|Subtract 3x and add 2 to get 2x = 8.'])
add('Function values','Replace every x with the input. Put negative inputs in brackets.',[
'Given f(x) = 2x + 1, find f(3).|Double 3 and add 1.',
'Given f(x) = x², find f(−3).|Multiply −3 by −3.',
'Given f(x) = 2x² − 3x + 1, find f(−2).|The three terms become 8, 6 and 1.',
'Given f(x) = 2ˣ, find f(3).|Multiply three factors of 2.',
'Given f(x) = x² + x, find f(2) − f(1).|The two values are 6 and 2. Subtract the second from the first.'])
add('Average rate of change','Divide the change in output by the change in input. Use the same endpoints for both.',[
'Temperature rises from 54°C to 60°C in 3 minutes. Find the average rise per minute.|Divide the 6°C rise by 3 minutes.',
'Find the average rate of change of x² from 1 to 3.|Divide 9 − 1 by 3 − 1.',
'If v(t) = 2t² + 3t, find the average acceleration from 2 to 4 seconds in m/s².|Velocity rises from 14 to 44. Divide the increase by 2.',
'If v(t) = 2t² + 3t, find the average acceleration from 2 to 2.1 seconds in m/s².|Divide 15.12 − 14 by 0.1.',
'Find the average rate of change of x² from 2 to 2.01.|Divide 4.0401 − 4 by 0.01.'])
add('Limits','A limit describes what the output approaches. Simplify first if substitution gives 0/0.',[
'What does 3x + 1 approach as x → 2?|Substitute 2 for x.',
'What does x² + 5 approach as x → 0?|The square tends to zero.',
'Find the limit of (x² − 9)/(x − 3) as x → 3.|For x ≠ 3, cancel x − 3 to get x + 3.',
'Find the limit of (4h + h²)/h as h → 0.|Cancel h and take the limit of 4 + h.',
'Find the limit of 1/x as x → +∞.|The numerator stays fixed while the denominator grows without bound.'])
add('Derivatives','A derivative is an instantaneous rate. The derivative of a constant is zero and that of xⁿ is n·xⁿ⁻¹.',[
'If f(x) = 8, find f′(2).|A constant never changes.',
'If f(x) = 3x + 7, find f′(0).|The slope of this line is 3.',
'If f(x) = x², find f′(3).|Evaluate 2x at 3.',
'If f(x) = x³, find f′(−2).|Evaluate 3x² at −2.',
'If v(t) = 2t² + 3t, find the acceleration at t = 2 in m/s².|Differentiate to get 4t + 3 and substitute 2.'])
add('Definite integrals','Find an antiderivative. Subtract its value at the lower bound from its value at the upper bound.',[
'Evaluate ∫₀² 3 dx.|Multiply the constant by the interval length.',
'Evaluate ∫₀² x dx.|Evaluate x²/2 at 2 and 0, then subtract.',
'Evaluate ∫₁³ 2x dx.|The antiderivative x² gives 9 − 1.',
'Evaluate ∫₀¹ 3x² dx.|The antiderivative x³ gives 1 − 0.',
'Evaluate ∫₋₁¹ x dx.|The values of x²/2 at the two endpoints are equal.'])
add('Vectors and determinants','A dot product sums pairwise products. For a 2 × 2 determinant, subtract the off-diagonal product from the diagonal product.',[
'Find the second component of (2, 3) + (1, 4).|Add the second entries, 3 and 4.',
'Find the dot product of (1, 2) and (3, 4).|Add 1 × 3 and 2 × 4.',
'Find the dot product of (2, −1) and (1, 2).|The products 2 and −2 cancel.',
'Find the determinant with rows (2, 1) and (3, 4).|Subtract 1 × 3 from 2 × 4.',
'Find the determinant with rows (1, 2) and (2, 4).|The two diagonal products are both 4.'])
const pairs=[[2,3],[4,1],[3,5],[7,2],[5,4]]
function gen(name:string,tip:string,make:(a:number,b:number)=>string){add(name,tip,pairs.map(([a,b])=>make(a,b)))}
gen('Powers and logarithms','A logarithm gives the exponent needed to produce a number.',(a,b)=>a%2?'Evaluate log₂('+2**b+').|Raising 2 to the power '+b+' gives '+2**b+'.':a+'² ÷ '+a+' + '+b+' = ?|Cancel one factor, then add '+b+'.')
gen('Factoring limits','Factor a difference of squares to remove the common factor.',(a,b)=>'Find the limit of (x² − '+a*a+')/(x − '+a+') as x → '+a+'.|Cancel x − '+a+' to get x + '+a+', then substitute.')
gen('Rationalization','Multiply the numerator and denominator by the conjugate.',(a,b)=>'Find the limit of [√('+a*a+' + '+b+'x) − '+a+']/x as x → 0.|Cancel x after rationalizing. The numerator is '+b+' and the denominator tends to '+2*a+'.')
gen('Trigonometric limits','In radians, sin(t)/t approaches 1 as t approaches 0.',(a,b)=>'Find the limit of sin('+a+'x)/('+b+'x) as x → 0.|Match the denominator with the sine argument. The remaining factor is '+a+'/'+b+'.')
gen('Continuity','Both one-sided limits must equal the function value.',(a,b)=>'f(x) = '+a+'x + 1 for x < '+b+' and x + c otherwise. Find c for continuity.|Match the two branches at '+b+' by solving '+(a*b+1)+' = '+b+' + c.')
gen('Product rule','Differentiate one factor at a time and add the products.',(a,b)=>'For f(x) = x²('+a+'x + '+b+'), find f′(1).|The product rule gives 2 × ('+a+' + '+b+') + '+a+'.')
gen('Chain rule','Differentiate the outer function, then multiply by the inner derivative.',(a,b)=>'Find the derivative of ('+a+'x + '+b+')³ at zero.|Multiply 3 × '+b+'² by the inner slope '+a+'.')
gen('Implicit differentiation','Treat y as a function of x. The derivative of y² is 2yy′.',(a,b)=>'Find the tangent slope of x² + y² = '+(a*a+b*b)+' at ('+a+', '+b+').|Solve 2x + 2yy′ = 0 for y′ to get −x/y.')
gen('Second derivatives','Differentiate twice before substituting.',(a,b)=>'Find f″(1) for f(x) = '+a+'x³ − '+b+'x².|Evaluate '+6*a+'x − '+2*b+' at 1.')
gen('Extrema','An upward-opening parabola reaches its minimum at its vertex.',(a,b)=>'Find the minimum of x² − '+2*a+'x + '+b+'.|Complete the square. At x = '+a+', the squared term vanishes, leaving '+b+' − '+a+'².')
gen('Normal lines','A normal is perpendicular to the tangent. Take the negative reciprocal of a nonzero slope.',(a,b)=>'Find the normal slope of y = '+a+'x² + '+b+'x at x = 1.|The tangent slope is '+(2*a+b)+'. Take its negative reciprocal.')
gen('Initial values','Use the initial value to determine the constant of integration.',(a,b)=>'F′(x) = '+2*a+'x and F(0) = '+b+'. Find F(2).|Integrate to obtain '+a+'x² + '+b+', then substitute 2.')
gen('Substitution','Use the linear expression as the new variable and change both bounds.',(a,b)=>'Integrate '+2*a+'('+a+'x + '+b+') over [0, 1].|The antiderivative is the square of the bracket. Subtract '+b+'² from '+(a+b)+'².')
gen('Integration by parts','Use ∫u dv = uv − ∫v du. Differentiate the logarithm.',(a,b)=>'Evaluate ∫₁ᵉ '+a+'x ln(x) dx minus '+a+'e²/4.|With u = ln x, the integral becomes '+a+'(e² + 1)/4. Subtract the given term.')
gen('Variable upper limits','Evaluate the integrand at the upper limit and multiply by its derivative.',(a,b)=>'F(x) integrates t² from 0 to '+a+'x + '+b+'. Find F′(0).|Square '+b+' and multiply by the inner derivative '+a+'.')
gen('First-order ODEs','Separate variables, integrate and apply the initial condition.',(a,b)=>'Given y′ = '+a+'y and y(0) = '+b+', find ln(y(1)/'+b+').|Divide y = '+b+' exp('+a+'x) by its initial value and take the log at 1.')
gen('Partial derivatives','Hold y constant when differentiating with respect to x.',(a,b)=>'For z = '+a+'x²y + '+b+'xy², find ∂z/∂x at (1, 2).|Evaluate '+2*a+'xy + '+b+'y² at the point.')
gen('Double integrals','On a rectangle, integrate in x first and then in y.',(a,b)=>'Integrate 2x over [0, '+a+'] × [0, '+b+'].|Integrating in x gives '+a*a+'. Multiply by the height '+b+'.')
gen('Matrix products','Take the dot product of a row of the first matrix and a column of the second.',(a,b)=>'Row 1 of A is ('+a+', '+b+'). Column 2 of B is (2, −3)ᵀ. Find entry (1, 2) of AB.|Compute 2 × '+a+' − 3 × '+b+'.')
gen('Linear systems','Add or subtract equations to eliminate one variable.',(a,b)=>'Solve for x if x + y = '+(a+b)+' and 2x − y = '+(2*a-b)+'.|Add the equations to get 3x = '+3*a+', then divide by 3.')
gen('Eigenvalues','A triangular matrix has its eigenvalues on the diagonal.',(a,b)=>'Find the larger eigenvalue for rows ('+a+', 3) and (0, '+b+').|The characteristic roots are '+a+' and '+b+'. Choose the larger one.')
Object.assign(english,{
'2026-12':['Find the limit of 1/x − ln(1+x)/(x sin x) as x → 0.','Combine the fractions. The leading term of sin x − ln(1+x) is x²/2, while x sin x behaves like x².','Limits'],
'2026-13':['Find the radius of curvature of x² + 2√3 xy + y² = 1 at (0, 1).','Implicit differentiation gives x + √3 y + (√3 x + y)y′ = 0. At the point, y′ = −√3 and differentiating again gives y″ = 2. The radius is (1+3)^(3/2)/2.','Curvature'],
'2026-16':['A has rows (1,b,−1) and (a+2,3,−3). If the canonical form of xᵀAAᵀx is y₁², find a+b.','A has rank one. The last column shows that row two is three times row one. Hence a+2 = 3 and 3b = 3.','Quadratic forms'],
'2025-11':['The integral of a/[x(2x+a)] from 1 to infinity equals ln 2. Find a.','Convergence requires a > −2. Integrate 1/x − 2/(2x+a) to get ln((2+a)/2). Equate the arguments of the logarithms.','Improper integrals'],
'2025-13':['As n → ∞, find the limit of (1/n²) Σₖ₌₁ⁿ⁻¹ k ln(k/n).','This is a Riemann sum for ∫₀¹ t ln t dt. Integration by parts gives t² ln(t)/2 − t²/4. Its limit at zero is zero.','Riemann sums'],
'2024-16':['The vectors (a,1,−1,1), (1,1,b,a) and (1,a,−1,1) are pairwise independent but jointly dependent. Find ab.','Since a ≠ 1, expressing the second vector in terms of the others gives two equal coefficients a/2. Solve a(a+1)=2 to get a=−2 and b=−a=2.','Dependence'],
'2023-14':['Find the normal slope of 3x³ = y⁵ + 2y³ at x = 1.','Here y = 1. Differentiate to obtain 9x² = (5y⁴ + 6y²)y′. Take the negative reciprocal of the tangent slope 9/11.','Normal lines'],
'2023-15':['A continuous function satisfies f(x+2) − f(x) = x and ∫₀² f(x) dx = 0. Find ∫₁³ f(x) dx.','Subtract the zero integral. Cancel the overlap and shift [2,3] back to [0,1]. This leaves ∫₀¹ x dx.','Integration'],
'2023-16':['A consistent three-variable system has rows r₁ to r₄ and right side (1,0,0,2)ᵀ. If det(r₁,r₂,r₃)=4, find det(r₂,r₃,r₄).','Expand row four in the first three rows. The right side fixes the coefficient of row one at 2. Repeated rows give zero, and a cyclic permutation preserves the sign. Multiply 4 by 2.','Determinants'],
'2022-12':['Given x² + xy + y³ = 3, find y″(1).','At x=1, y=1. Solve 2x+y+(x+3y²)y′=0 to get y′=−3/4. Substitute into 2+2y′+6y(y′)²+(x+3y²)y″=0.','Implicit derivatives']
})

