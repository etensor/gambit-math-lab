const tex = String.raw

const section = (title, body) => ({ title, body })
const example = (prompt, solution) => ({ prompt, solution })
const choice = (prompt, options, correct, hint, explanation) => ({
  prompt,
  options,
  correct,
  hint,
  explanation,
})
const written = (prompt, hint, explanation) => ({ prompt, hint, explanation })

export default [
  {
    id: 'linear',
    title: 'Linear algebra',
    lessons: [
      {
        title: 'Eigenvalues and eigenvectors',
        minutes: 12,
        intro:
          'A matrix can stretch, shear, and rotate a whole plane. Which lines through the origin survive the transformation?',
        sections: [
          section(
            'Find the invariant directions',
            tex`Pick a nonzero vector $v$ and apply a square matrix $A$. If the result lies on the same line, all the action along that line reduces to multiplication by a scalar.

$$\boxed{A\mathbf v = \lambda\mathbf v}\qquad \mathbf v\ne\mathbf 0$$

The vector $v$ is an eigenvector and $\lambda$ is its eigenvalue. A negative value reverses the direction. A zero value collapses the entire line to the origin. Any nonzero multiple of $v$ works just as well.`,
          ),
          section(
            'Turn geometry into an equation',
            tex`Move both terms to the left. The system $(A-\lambda I)v=0$ needs a nonzero solution, so the matrix must be singular. Find the roots of

$$\det(A-\lambda I)=0.$$

For each root, solve the homogeneous system. Its null space is the eigenspace, including the zero vector. The zero vector itself cannot identify a direction, which is why the definition excludes it.`,
          ),
          section(
            'Choose the scalar field',
            tex`A quarter turn sends every real direction to a perpendicular one. Its characteristic equation $\lambda^2+1=0$ has no real roots, but over $\mathbb C$ the same matrix has eigenvalues $i$ and $-i$.`,
          ),
        ],
        example: example(
          tex`Find the real eigenpairs of $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$.`,
          tex`Expand the determinant and factor.

$$\begin{aligned}
\det(A-\lambda I)&=(3-\lambda)^2-1\\
&=(4-\lambda)(2-\lambda).
\end{aligned}$$

For $\lambda=4$, the first row gives $-x+y=0$, so take $(1,1)^T$. For $\lambda=2$, it gives $x+y=0$, so take $(1,-1)^T$. Multiplication returns $(4,4)^T$ and $(2,-2)^T$ respectively.`,
        ),
        questions: [
          choice(
            tex`For $A=\begin{pmatrix}2&3\\0&5\end{pmatrix}$ and $v=(1,1)^T$, which scalar satisfies $Av=\lambda v$?`,
            ['$2$', '$3$', '$5$', '$7$'],
            2,
            'Compute the two row sums.',
            '$Av=(5,5)^T=5v$. Reading only the first diagonal entry would miss the contribution of the second coordinate.',
          ),
          written(
            tex`Find all eigenvectors of $B=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Does its repeated root give two independent directions?`,
            tex`Solve $(B-2I)v=0$ one row at a time.`,
            tex`The determinant is $(2-\lambda)^2$, so the only eigenvalue is $2$. The first row forces $y=0$ while $x$ is free. Every eigenvector is $(x,0)^T$ with $x\ne0$. The eigenspace has dimension one despite the double root.`,
          ),
        ],
      },
      {
        title: 'Diagonalization and matrix powers',
        minutes: 15,
        intro:
          'Changing coordinates once can turn a hundred matrix multiplications into a handful of scalar powers.',
        sections: [
          section(
            'Build a basis from eigenvectors',
            tex`Place independent eigenvectors of an $n\times n$ matrix in the columns of $P$, with matching eigenvalues along the diagonal of $D$. If you find $n$ such vectors, then

$$AP=PD \quad\Longrightarrow\quad A=PDP^{-1}.$$

Read the product from right to left. Enter eigenvector coordinates with $P^{-1}$, scale each coordinate independently with $D$, then return with $P$.`,
          ),
          section(
            'Track one mode at a time',
            tex`In a product of copies of $A$, adjacent factors $P^{-1}P$ cancel. For positive integers $k$,

$$A^kx=PD^kP^{-1}x=\sum_{j=1}^n c_j\lambda_j^k v_j,$$

where $c=P^{-1}x$. Modes with $|\lambda_j|<1$ decay. A growing mode matters only when its coefficient is nonzero.`,
          ),
          section(
            'Check the dimensions',
            tex`Distinct eigenvalues give independent eigenvectors. To see why, assume a shortest linear dependence and apply $A-\lambda_1 I$. This removes the first term and rescales all remaining terms by nonzero factors, contradicting minimality. With repeated roots, count independent vectors in each eigenspace before proceeding.`,
          ),
        ],
        example: example(
          tex`Compute $A^k(1,0)^T$ for $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$.`,
          tex`The vector $(1,0)^T$ is half the sum of $(1,1)^T$ and $(1,-1)^T$, whose eigenvalues are $4$ and $2$. Thus

$$A^k\binom{1}{0}=\frac12\binom{4^k+2^k}{4^k-2^k}.$$

At $k=1$ this recovers the first column of $A$.`,
        ),
        questions: [
          choice(
            tex`A real $3\times3$ matrix has eigenvalues $2,2,5$. Which condition guarantees diagonalizability?`,
            [
              tex`$\dim\ker(A-2I)=2$`,
              '$A$ is invertible',
              tex`$\det A=20$`,
              tex`$\operatorname{tr} A=9$`,
            ],
            0,
            'Count basis vectors, including the one from the simple root.',
            'Two independent vectors for $2$ and one for $5$ form a basis. The other three properties already follow from the eigenvalues alone.',
          ),
          written(
            tex`Suppose $A=P\operatorname{diag}(1,-1/2)P^{-1}$. Find $\lim_{k\to\infty}A^k$ and prove that the limit is a projection.`,
            'Raise the diagonal entries to the power $k$ before passing to the limit.',
            tex`Since $(-1/2)^k\to0$, the limit is $L=P\operatorname{diag}(1,0)P^{-1}$. Squaring gives $L^2=L$ by cancellation. It fixes the first column of $P$ and kills the second, so it projects onto the first direction along the second.`,
          ),
        ],
      },
      {
        title: 'Symmetric forms and the spectral theorem',
        minutes: 16,
        intro:
          'A quadratic form with a cross term can hide the axes of an ellipse. Orthogonal eigenvectors reveal them.',
        sections: [
          section(
            'Rotate the coordinates',
            tex`The real spectral theorem gives an orthonormal eigenbasis for every real symmetric matrix $A$. With these vectors as columns of $Q$, write $A=Q\Lambda Q^T$ and set $y=Q^Tx$. Then

$$x^TAx=\sum_{j=1}^n\lambda_j y_j^2,\qquad \|x\|^2=\sum_{j=1}^n y_j^2.$$

Cross terms disappear and lengths stay unchanged. Symmetry explains orthogonality for distinct eigenvalues since $(Au)^Tv=u^TAv$ forces $(\lambda_u-\lambda_v)u^Tv=0$.`,
          ),
          section(
            'Bound every direction',
            tex`For $x\ne0$, divide by its squared length. The resulting Rayleigh quotient is a weighted average of eigenvalues with weights $y_j^2/\|x\|^2$.

$$\lambda_{\min}\le\frac{x^TAx}{x^Tx}\le\lambda_{\max}.$$

Each bound is attained by a matching eigenvector. Positive definiteness therefore means that the smallest eigenvalue is strictly positive.`,
          ),
        ],
        example: example(
          'Find the range of $3x^2+2xy+3y^2$ on $x^2+y^2=1$.',
          tex`The off-diagonal entry contributes twice, so the matrix is $\begin{pmatrix}3&1\\1&3\end{pmatrix}$. In coordinates $s=(x+y)/\sqrt2$ and $t=(x-y)/\sqrt2$, the form becomes $4s^2+2t^2=2+2s^2$. Its range is $[2,4]$.`,
        ),
        questions: [
          choice(
            'A real symmetric matrix has eigenvalues $-2,0,3$. Which description fits its quadratic form?',
            ['Positive definite', 'Positive semidefinite', 'Negative semidefinite', 'Indefinite'],
            3,
            'Test the form on unit eigenvectors.',
            'The form attains both $-2$ and $3$ on the unit sphere. The zero eigenvalue also makes the matrix singular.',
          ),
          written(
            tex`For a real symmetric $A$, show that $\max_{\|x\|=1}\|Ax\|=\max_j|\lambda_j|$.`,
            'Square the length in an orthonormal eigenbasis.',
            tex`Write $x=\sum_j y_jv_j$ with $\sum_j y_j^2=1$. Orthogonality gives $\|Ax\|^2=\sum_j\lambda_j^2y_j^2\le\max_j\lambda_j^2$. Choosing a unit eigenvector of greatest absolute eigenvalue attains equality. Take square roots.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'analysis',
    title: 'Real analysis',
    lessons: [
      {
        title: 'Limits and error bounds',
        minutes: 12,
        intro:
          'A limit is a promise about every sufficiently late term. Make that promise concrete by computing how late is enough.',
        sections: [
          section(
            'Read the quantifiers in order',
            tex`A real sequence $(a_n)$ tends to $L$ exactly when

$$\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n\ge N:\quad |a_n-L|<\varepsilon.$$

The tolerance comes first. Your threshold $N$ may depend on it. After choosing $N$, the inequality must hold for the entire tail, even if the terms oscillate.`,
          ),
          section(
            'Build a threshold',
            tex`For a candidate limit, bound the error by something easy to invert. If $|a_n-L|\le C/n$ for $n\ge1$ and $C>0$, it suffices to ensure $n>C/\varepsilon$. Choose $N=\lfloor C/\varepsilon\rfloor+1$ to preserve the strict inequality.`,
          ),
          section(
            'Disprove a candidate',
            tex`To refute convergence to $L$, find one positive tolerance such that every tail contains a term at least that far from $L$. To refute convergence altogether, two subsequences with different limits suffice, since every subsequence of a convergent sequence inherits its limit.`,
          ),
        ],
        example: example(
          tex`Prove that $a_n=(3n+1)/(n+2)\to3$.`,
          tex`Subtract the proposed limit and simplify.

$$|a_n-3|=\frac{5}{n+2}<\frac5n.$$

Given $\varepsilon>0$, choose $N=\lfloor5/\varepsilon\rfloor+1$. For all $n\ge N$, the error is below $5/N<\varepsilon$.`,
        ),
        questions: [
          choice(
            tex`For $a_n=1/n^2$, what is the smallest positive integer $N$ ensuring $a_n<0.01$ for all $n\ge N$?`,
            ['$9$', '$10$', '$11$', '$101$'],
            2,
            'Check equality at $n=10$.',
            'At $n=10$ the error equals the tolerance. At $11$ it is strictly smaller and continues decreasing.',
          ),
          written(
            tex`Prove $\sqrt{n^2+n}-n\to1/2$ by giving an explicit error bound.`,
            'Multiply by the conjugate twice, once to simplify and once to bound the error.',
            tex`Rationalization gives $a_n=1/(\sqrt{1+1/n}+1)$. Thus $|a_n-1/2|=1/[2n(\sqrt{1+1/n}+1)^2]\le1/(8n)$. For any $\varepsilon>0$, take $N=\lfloor1/(8\varepsilon)\rfloor+1$. Every $n\ge N$ then has error below $\varepsilon$.`,
          ),
        ],
      },
      {
        title: 'Compactness and extrema',
        minutes: 14,
        intro:
          'Why must a continuous function on a closed interval attain its supremum? Watch what happens to points that nearly attain it.',
        sections: [
          section(
            'Keep a limit inside the set',
            tex`In Euclidean space, compactness is equivalent to being closed and bounded. Its sequential characterization is especially useful.

$$x_n\in K\quad\Longrightarrow\quad \exists\,x_{n_j}\to x_*\in K$$

Boundedness produces a convergent subsequence by Bolzano–Weierstrass. Closedness keeps its limit in $K$. The equivalence with closed and bounded can fail in infinite-dimensional spaces.`,
          ),
          section(
            'Pass the limit through the function',
            tex`Let $K$ be nonempty and compact and $f:K\to\mathbb R$ continuous. If $f$ were unbounded above, we could select $x_n$ with $f(x_n)>n$. A convergent subsequence in $K$ would force its function values to converge to a finite number, a contradiction.

Now let $M=\sup_K f$. Select $x_n$ with $M-1/n<f(x_n)\le M$. Along a convergent subsequence, continuity gives $f(x_*)=M$. Apply this to $-f$ for the minimum.`,
          ),
        ],
        example: example(
          'Compare the maxima of $f(x)=x$ on $(0,1)$ and $[0,1]$.',
          tex`Both suprema equal $1$. On the open interval every $x$ has a larger neighbor $(x+1)/2$. The sequence $1-1/n$ for $n\ge2$ approaches the missing endpoint. Closing the interval includes the limit, so $f(1)=1$ is the maximum.`,
        ),
        questions: [
          choice(
            tex`Which domain guarantees both extrema for every continuous real-valued function on it?`,
            [tex`$(0,1]$`, tex`$\{0\}\cup\{1/n:n\ge1\}$`, tex`$\mathbb R$`, tex`$\{1/n:n\ge1\}$`],
            1,
            'Look for a bounded set containing all its accumulation points.',
            'The second set includes its only accumulation point, zero, and is bounded. On the first and fourth the identity misses its infimum. On the real line it is unbounded.',
          ),
          written(
            tex`For nonempty compact $K\subset\mathbb R^d$ and $p\notin K$, prove $\inf_{x\in K}\|x-p\|>0$.`,
            'Apply the minimum theorem to a distance function.',
            tex`The reverse triangle inequality shows $|\|x-p\|-\|y-p\||\le\|x-y\|$, so the distance is continuous. It attains a minimum at some $x_*\in K$. A zero minimum would give $x_*=p$, contradicting $p\notin K$.`,
          ),
        ],
      },
      {
        title: 'Uniform convergence',
        minutes: 15,
        intro:
          'A sequence of curves can settle at every fixed point while a moving region still carries a large error.',
        sections: [
          section(
            'Control the worst error',
            tex`Pointwise convergence allows a different threshold at each $x$. Uniform convergence on a nonempty domain $D$ requires one threshold for the entire domain. Equivalently,

$$\|f_n-f\|_\infty=\sup_{x\in D}|f_n(x)-f(x)|\to0.$$

A convenient disproof is to choose points $x_n$ where the error remains large. These points may move with $n$.`,
          ),
          section(
            'Preserve continuity',
            tex`Suppose continuous $f_n$ converge uniformly to $f$. Fix $a$ and $\varepsilon>0$. Choose one index $N$ with uniform error below $\varepsilon/3$. Then

$$|f(x)-f(a)|\le 2\|f-f_N\|_\infty+|f_N(x)-f_N(a)|.$$

Continuity of this single $f_N$ makes the final term smaller than $\varepsilon/3$ near $a$. This proves continuity of $f$ at $a$.`,
          ),
        ],
        example: example(
          tex`Study $x^n$ on $[0,1)$ and on $[0,1/2]$.`,
          tex`Both pointwise limits are zero. On $[0,1)$ the supremum is always $1$ even though no point attains it. On $[0,1/2]$ the supremum is $2^{-n}\to0$, so convergence there is uniform.`,
        ),
        questions: [
          choice(
            tex`Which sequence tends uniformly to zero on $\mathbb R$?`,
            [tex`$x/n$`, tex`$\sin(x/n)$`, tex`$e^{-(x-n)^2}$`, tex`$\sin(nx)/n$`],
            3,
            'Find a bound independent of $x$.',
            tex`The last sequence is bounded in absolute value by $1/n$. The first is unbounded for each $n$, and the other two attain $1$ at $n\pi/2$ and $n$.`,
          ),
          written(
            tex`Prove that $f_n(x)=nx/(1+n^2x^2)$ tends pointwise but not uniformly to zero on $[0,1]$.`,
            'Evaluate the function at $x=1/n$.',
            tex`At zero every term is zero. For each fixed $x>0$, $0\le f_n(x)\le1/(nx)\to0$. But $f_n(1/n)=1/2$ for all $n\ge1$, so the supremum of the error never falls below $1/2$.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'algebra',
    title: 'Abstract algebra',
    lessons: [
      {
        title: 'Groups and symmetries',
        minutes: 12,
        intro:
          'Rotate a square, then reflect it. Reversing those two moves changes the result, even though each move is reversible.',
        sections: [
          section(
            'Compose reversible actions',
            tex`A group is a set with a closed associative operation, an identity $e$, and an inverse for every element.

$$(ab)c=a(bc),\qquad ae=ea=a,\qquad aa^{-1}=a^{-1}a=e$$

For symmetries use function composition, reading $ab$ as applying $b$ first. Composition is associative because either grouping applies the same actions in the same order. A group is abelian if $ab=ba$ always holds.`,
          ),
          section(
            'Compute with a relation',
            tex`Let $r$ rotate a centered square by $90^\circ$ counterclockwise and $s$ reflect across the horizontal axis. Reflection reverses orientation, so $sr=r^{-1}s$. Also $r^4=s^2=e$. Move reflections to the right to write every symmetry as $r^ks^j$ with $0\le k<4$ and $j\in\{0,1\}$.`,
          ),
        ],
        example: example(
          'Simplify $rsrs$ for the square.',
          tex`Replace the middle $sr$ by $r^{-1}s$. Then $rsrs=rr^{-1}ss=e$. In particular the composition $rs$ is its own inverse.`,
        ),
        questions: [
          choice(
            'In an arbitrary group, which expression always equals the inverse of $ab$?',
            ['$a^{-1}b^{-1}$', '$b^{-1}a^{-1}$', '$ba$', '$ab$'],
            1,
            'Undo the last action first.',
            'Both products cancel. For instance $(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=e$.',
          ),
          written(
            'Prove that if every element satisfies $g^2=e$, the group is abelian.',
            'Apply the hypothesis to $a$, $b$, and $ab$.',
            'Every element is its own inverse. Thus $ab=(ab)^{-1}=b^{-1}a^{-1}=ba$ for arbitrary $a,b$.',
          ),
        ],
      },
      {
        title: 'Cosets and counting',
        minutes: 13,
        intro:
          'A subgroup tiles the whole group with equally sized translates. Counting the tiles rules out impossible subgroup sizes.',
        sections: [
          section(
            'Translate a subgroup',
            tex`For $H\le G$, a left coset is $gH=\{gh:h\in H\}$. Left multiplication by $g$ has inverse multiplication by $g^{-1}$, giving a bijection from $H$ to $gH$. The test for equality is

$$aH=bH\quad\Longleftrightarrow\quad b^{-1}a\in H.$$

Indeed if $a=bh$ for $h\in H$, then $aH=bhH=bH$. Conversely equality puts $a$ in $bH$.`,
          ),
          section(
            'Count the partition',
            tex`If $ax=by$ with $x,y\in H$, then $b^{-1}a=yx^{-1}\in H$. Thus intersecting cosets coincide. Every element lies in its own coset, so for finite groups

$$|G|=[G:H]\,|H|,$$

where the index $[G:H]$ counts left cosets. This is Lagrange’s theorem.`,
          ),
        ],
        example: example(
          'List the left cosets of the rotations in the group of symmetries of a square.',
          tex`With $H=\{e,r,r^2,r^3\}$, the other coset is $sH=\{s,sr,sr^2,sr^3\}$. The first contains all four rotations and the second all four reflections. The index is $8/4=2$.`,
        ),
        questions: [
          choice(
            'A group of order $30$ has a subgroup of order $6$. How many left cosets are there?',
            ['$5$', '$6$', '$24$', '$180$'],
            0,
            'Each coset has six elements.',
            'The index is the total size divided by the size of one tile, $30/6=5$.',
          ),
          written(
            'Show that a group of prime order $p$ is generated by any of its nonidentity elements.',
            'Apply Lagrange’s theorem to the subgroup of powers of a chosen element.',
            tex`Choose $g\ne e$. The subgroup $\langle g\rangle$ contains $e$ and $g$, so its order exceeds one. Its order divides $p$ and therefore equals $p$. The subgroup exhausts the group.`,
          ),
        ],
      },
      {
        title: 'Homomorphisms and quotients',
        minutes: 15,
        intro:
          'A structure-preserving map can merge several elements. The elements sent to the identity tell you exactly which ones merge.',
        sections: [
          section(
            'Identify the kernel',
            tex`A homomorphism $\phi:G\to K$ satisfies $\phi(ab)=\phi(a)\phi(b)$. Write $N=\ker\phi=\{g:\phi(g)=e_K\}$. Then

$$\phi(a)=\phi(b)\iff b^{-1}a\in N\iff aN=bN.$$

The kernel is normal because $\phi(gng^{-1})=\phi(g)e_K\phi(g)^{-1}=e_K$ for every $n\in N$ and $g\in G$.`,
          ),
          section(
            'Multiply whole cosets',
            tex`For a normal subgroup $N$, define $(aN)(bN)=abN$. Choosing different representatives gives $(an)(bm)=ab(b^{-1}nb)m\in abN$ because $b^{-1}nb\in N$. This independence makes the quotient group $G/N$ well-defined.

For a kernel, $aN\mapsto\phi(a)$ gives a bijective homomorphism from $G/N$ onto the image of $\phi$ by the equality test above.`,
          ),
        ],
        example: example(
          tex`Identify the quotient of $(\mathbb R^2,+)$ by the horizontal axis.`,
          tex`Use $\phi(x,y)=y$. Addition is preserved and the kernel consists exactly of $(x,0)$. Each coset is a horizontal line. Sending it to its height identifies the quotient with $(\mathbb R,+)$.`,
        ),
        questions: [
          choice(
            tex`For $\phi(x,y)=2x-y$ on $(\mathbb R^2,+)$, which point belongs to the kernel?`,
            ['$(0,1)$', '$(2,1)$', '$(1,2)$', '$(1,-2)$'],
            2,
            'The target identity is zero.',
            'The kernel is the line $y=2x$. Only $(1,2)$ satisfies this equation among the options.',
          ),
          written(
            tex`Prove that a group homomorphism $\phi$ is injective exactly when $\ker\phi=\{e\}$.`,
            tex`Rewrite $\phi(a)=\phi(b)$ using $b^{-1}a$.`,
            tex`Injectivity forces every element mapping to $\phi(e)$ to equal $e$. Conversely if the kernel is trivial and $\phi(a)=\phi(b)$, then $b^{-1}a\in\ker\phi$, so $b^{-1}a=e$ and $a=b$.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'ode',
    title: 'Differential equations',
    lessons: [
      {
        title: 'Separation and equilibria',
        minutes: 13,
        intro:
          'Dividing by a factor of the unknown function can erase an entire solution. Find the constant solutions first.',
        sections: [
          section(
            'Separate the variables',
            tex`For $y'=a(t)b(y)$ with continuous factors, each root of $b$ gives a constant solution. On intervals where $b(y)\ne0$, the chain rule gives

$$\int_{y(t_0)}^{y(t)}\frac{du}{b(u)}=\int_{t_0}^t a(s)\,ds.$$

Differentiate both sides to recover the original equation. Solving implicitly can be enough to determine the interval of existence.`,
          ),
          section(
            'Check uniqueness locally',
            tex`For $y'=f(t,y)$, continuity together with a continuous partial derivative $\partial f/\partial y$ near the initial point suffices for local existence and uniqueness. A solution cannot cross an equilibrium where uniqueness holds. Local uniqueness still allows a solution to grow without bound in finite time.`,
          ),
        ],
        example: example(
          tex`Solve $y'=y^2$, $y(0)=2$, on its maximal interval containing zero.`,
          tex`Zero is the equilibrium. Along the positive branch, integration gives $-1/y+1/2=t$, hence $y=2/(1-2t)$. The denominator vanishes at $1/2$. The maximal interval containing zero is $(-\infty,1/2)$.`,
        ),
        questions: [
          choice(
            "Which are all equilibria of $y'=y(3-y)$?",
            ['$0$ only', '$3$ only', '$-3$ and $3$', '$0$ and $3$'],
            3,
            'A constant function has zero derivative.',
            'Setting the right side to zero gives exactly the two roots $0$ and $3$.',
          ),
          written(
            tex`Solve $y'=y(1-y)$ for $0<y(0)=c<1$ and compute the limit as $t\to\infty$.`,
            tex`Use $1/[y(1-y)]=1/y+1/(1-y)$.`,
            tex`Uniqueness keeps the solution between zero and one. Integration gives $\log(y/(1-y))=t+\log(c/(1-c))$. Solving yields $y(t)=1/[1+((1-c)/c)e^{-t}]$. It is defined on the whole line and tends to $1$ as $t\to\infty$.`,
          ),
        ],
      },
      {
        title: 'Integrating factors',
        minutes: 11,
        intro:
          'A first-order linear equation hides a product rule. Find the multiplier that makes that rule visible.',
        sections: [
          section(
            'Match the missing derivative',
            tex`Given $y'+p(t)y=q(t)$ with continuous coefficients, seek $\mu$ such that $\mu y'+\mu p y=(\mu y)'$. This requires $\mu'=p\mu$, so take

$$\mu(t)=\exp\!\left(\int_{t_0}^{t}p(s)\,ds\right).$$

The factor stays positive and equals one at $t_0$. Integrating the product derivative now gives $y(t)=[y(t_0)+\int_{t_0}^t\mu(s)q(s)\,ds]/\mu(t)$.`,
          ),
          section(
            'Separate memory from forcing',
            tex`When $p(t)=a>0$ and $t_0=0$, rewrite the solution as

$$y(t)=e^{-at}y(0)+\int_0^t e^{-a(t-s)}q(s)\,ds.$$

The initial condition fades exponentially. An input at time $s$ contributes according to its age $t-s$, so recent inputs carry more weight.`,
          ),
        ],
        example: example(
          tex`Solve $y'+2y=6$ with $y(0)=1$.`,
          tex`Multiplication by $e^{2t}$ gives $(e^{2t}y)'=6e^{2t}$. Integrate from zero to $t$ to obtain $e^{2t}y-1=3(e^{2t}-1)$. Therefore $y=3-2e^{-2t}$ and the equilibrium is $3$.`,
        ),
        questions: [
          choice(
            tex`Which integrating factor normalized at zero works for $y'-2ty=1$?`,
            ['$e^{t^2}$', '$e^{-t^2}$', '$e^{-2t}$', '$t^2$'],
            1,
            'Integrate the coefficient of $y$ with its sign.',
            tex`The coefficient is $-2t$, whose integral from $0$ to $t$ is $-t^2$. The logarithmic derivative of $e^{-t^2}$ is $-2t$.`,
          ),
          written(
            tex`Solve $ty'+2y=t^2$ for $t>0$ with $y(1)=0$.`,
            'Divide by $t$ before identifying the integrating factor.',
            tex`The equation becomes $y'+(2/t)y=t$. With $\mu=t^2$, we have $(t^2y)'=t^3$. Integration from $1$ gives $t^2y=(t^4-1)/4$, so $y=(t^2-t^{-2})/4$.`,
          ),
        ],
      },
      {
        title: 'Linear systems and stability',
        minutes: 15,
        intro:
          'A system of two differential equations can spiral, collapse, or split along a saddle. The eigenvalues separate these behaviors.',
        sections: [
          section(
            'Build exponential solutions',
            tex`For $x'=Ax$ with a constant real matrix, each eigenpair gives a solution because

$$\frac{d}{dt}(e^{\lambda t}v)=\lambda e^{\lambda t}v=A(e^{\lambda t}v).$$

When eigenvectors form a basis, expand $x(0)=\sum c_jv_j$ to get $x(t)=\sum c_je^{\lambda_jt}v_j$. For complex eigenpairs, the real and imaginary parts of a solution each solve the real system.`,
          ),
          section(
            'Read the phase portrait',
            tex`An eigenvalue $a+ib$ contributes a scale $e^{at}$ and oscillation with angular frequency $|b|$. For a real planar system, two negative real eigenvalues give a sink. Opposite signs give a saddle. A nonreal pair with negative real part gives a spiral sink. Purely imaginary nonzero eigenvalues give closed orbits for the planar linear system.`,
          ),
        ],
        example: example(
          tex`For $A=\begin{pmatrix}-1&-2\\2&-1\end{pmatrix}$, find the solution starting at $(1,0)^T$.`,
          tex`The diagonal contributes decay and the remaining matrix generates rotation at speed $2$. Try $x(t)=e^{-t}(\cos 2t,\sin 2t)^T$. Differentiation gives $x_1'=-x_1-2x_2$ and $x_2'=2x_1-x_2$. Its norm is $e^{-t}$, so the orbit spirals inward.`,
        ),
        questions: [
          choice(
            'A real planar system has eigenvalues $-3$ and $1$. What is the origin?',
            ['Saddle', 'Spiral sink', 'Center', 'Source'],
            0,
            'Track each eigenvector separately.',
            'One line contracts like $e^{-3t}$ while the other grows like $e^t$.',
          ),
          written(
            tex`For $x'=Ax$ with $A=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$ and $x(0)=(a,b)^T$, prove every solution tends to zero.`,
            'Solve the second coordinate first and substitute into the first.',
            tex`We obtain $x_2=be^{-t}$ and $x_1'+x_1=be^{-t}$. Thus $(e^tx_1)'=b$, giving $x_1=(a+bt)e^{-t}$. Since $te^{-t}\to0$, both coordinates decay even though there is only one independent eigenvector.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'topology',
    title: 'Topology',
    lessons: [
      {
        title: 'Open sets and boundaries',
        minutes: 12,
        intro:
          'At each point in a set, ask how far you can move in any direction without leaving. The answer depends on the surrounding space.',
        sections: [
          section(
            'Look for a ball at every point',
            tex`In a metric space $(X,d)$ the open ball $B_r(x)$ consists of points $y\in X$ with $d(x,y)<r$. A subset $U$ is open exactly when

$$\forall x\in U\quad \exists r>0:\quad B_r(x)\subseteq U.$$

The radius may shrink as $x$ approaches an edge. A set is closed when its complement is open. The empty set and $X$ are always both open and closed.`,
          ),
          section(
            'Describe an edge from both sides',
            tex`The interior $A^\circ$ consists of points having some open ball contained in $A$. The closure $\overline A$ consists of points whose every open ball intersects $A$. A boundary point sees both $A$ and its complement in every ball, so

$$\partial A=\overline A\setminus A^\circ.$$

In the usual real line $[0,1)$ has interior $(0,1)$, closure $[0,1]$, and boundary $\{0,1\}$.`,
          ),
          section(
            'Change the ambient space',
            tex`In a subspace $Y\subset X$, an open ball is $Y\cap B_r(x)$. The set $[0,1)$ is open in $[0,2]$ because it equals $(-1,1)\cap[0,2]$. No negative point can spoil the ball around zero in that subspace.`,
          ),
        ],
        example: example(
          tex`Find the boundary of $A=\mathbb Q$ in the usual real line.`,
          tex`Every nonempty open interval contains a rational and an irrational number. Thus every ball meets both $A$ and its complement. It follows that $\overline A=\mathbb R$, $A^\circ=\varnothing$, and $\partial A=\mathbb R$.`,
        ),
        questions: [
          choice(
            tex`In $X=[0,1]$ with the usual distance, which subset is open in $X$ but not in $\mathbb R$?`,
            [tex`$\{0\}$`, '$[0,1/2]$', '$(0,1/2)$', '$[0,1/2)$'],
            3,
            'Intersect an open interval containing zero with $X$.',
            tex`The fourth set is $X\cap(-1,1/2)$. In the whole real line every ball around zero contains negative numbers outside the set.`,
          ),
          written(
            'Prove that a finite intersection of open sets is open. Give a counterexample for countably many sets.',
            'At a point in the intersection, take the smallest of finitely many positive radii.',
            tex`For $x\in\bigcap_{j=1}^m U_j$, choose $r_j>0$ with $B_{r_j}(x)\subset U_j$. The positive minimum of the radii gives a ball inside the intersection. In $\mathbb R$ the intersection of $(-1/n,1/n)$ over all $n\ge1$ is $\{0\}$, which contains no open ball around zero.`,
          ),
        ],
      },
      {
        title: 'Continuous maps and preimages',
        minutes: 13,
        intro:
          'Continuity can be tested by pulling open sets back through a function. This works even when no distance has been specified.',
        sections: [
          section(
            'Pull an open set back',
            tex`A topology on $X$ is a collection of open sets containing $X$ and $\varnothing$ and closed under arbitrary unions and finite intersections. For topological spaces $X,Y$, a function $f:X\to Y$ is continuous precisely when

$$V\text{ open in }Y\implies f^{-1}(V)\text{ open in }X.$$

Here $f^{-1}(V)=\{x\in X:f(x)\in V\}$. This notation is valid even when $f$ has no inverse function.`,
          ),
          section(
            'Recover the metric definition',
            tex`Assume preimages of open sets are open. Given $x$ and $\varepsilon>0$, the preimage of $B_\varepsilon(f(x))$ contains an open ball $B_\delta(x)$. This is exactly the local distance requirement for continuity.

Conversely, for each $x$ mapping into open $V$, choose a ball around $f(x)$ inside $V$. Metric continuity supplies a ball around $x$ mapping inside that ball. The preimage is therefore open.`,
          ),
        ],
        example: example(
          tex`For $f(x)=x^2$ on $\mathbb R$, compare $f^{-1}((1,4))$ and $f((-1,1))$.`,
          tex`The inequalities $1<x^2<4$ yield the open preimage $(-2,-1)\cup(1,2)$. The image of $(-1,1)$ is $[0,1)$, which fails to be open in $\mathbb R$. Continuity imposes the openness condition on preimages.`,
        ),
        questions: [
          choice(
            tex`If $f:X\to Y$ is continuous and $C$ is closed in $Y$, what must be closed in $X$?`,
            [tex`$f^{-1}(C)$`, tex`$f^{-1}(Y\setminus C)$`, 'Every singleton', 'Every open subset'],
            0,
            'Take the preimage of the complement.',
            tex`The complement of $f^{-1}(C)$ equals $f^{-1}(Y\setminus C)$, which is open by continuity. Hence $f^{-1}(C)$ is closed.`,
          ),
          written(
            tex`Given continuous $f:X\to Y$ and $g:Y\to Z$, prove $g\circ f$ continuous using only open sets.`,
            'Reverse the order of maps when taking the preimage.',
            tex`Take any open $U\subseteq Z$. Continuity of $g$ gives open $g^{-1}(U)$ in $Y$. By continuity of $f$, its preimage $f^{-1}(g^{-1}(U))$ is open in $X$. This is exactly $(g\circ f)^{-1}(U)$, as required.`,
          ),
        ],
      },
      {
        title: 'Connectedness and paths',
        minutes: 14,
        intro:
          'A connected space cannot be split into two open pieces. That single condition explains why a continuous curve cannot skip an intermediate height.',
        sections: [
          section(
            'Rule out a separation',
            tex`A separation of $X$ consists of two nonempty disjoint open sets $U,V$ with $X=U\cup V$. A space is connected if no such pair exists. Equivalently,

$$U\text{ open and closed in }X\implies U\in\{\varnothing,X\}.$$

Indeed either side of a separation has the other as its open complement. For a subset, always test openness in its subspace topology.`,
          ),
          section(
            'Carry connectedness through a map',
            tex`Suppose $X$ is connected and $f:X\to Y$ continuous. If $f(X)$ had a separation, the preimages of the two parts would be disjoint, open, nonempty, and cover $X$. This contradiction proves $f(X)$ connected.

In $\mathbb R$, connected subsets are intervals. If a point between two values were missing, the two open half-lines at that point would separate the image.`,
          ),
          section(
            'Connect two points with a path',
            tex`A path from $a$ to $b$ is continuous $\gamma:[0,1]\to X$ with those endpoints. If every pair admits a path, a separation would split some path image, contradicting connectedness of $[0,1]$. Thus path connectedness implies connectedness.`,
          ),
        ],
        example: example(
          tex`Why are $\mathbb R$ and $\mathbb R^2$ not homeomorphic?`,
          tex`A homeomorphism is a continuous bijection with continuous inverse. Removing zero from $\mathbb R$ separates the two half-lines. Removing a single point from the plane leaves it path connected since a polygonal path can detour around the missing point. A homeomorphism would restrict to a homeomorphism of the punctured spaces, which cannot preserve these different connectedness properties.`,
        ),
        questions: [
          choice(
            tex`Which subset of $\mathbb R$ is connected?`,
            [tex`$\mathbb Q$`, tex`$\mathbb R\setminus\{0\}$`, '$[-2,3)$', tex`$\{0,1\}$`],
            2,
            'Look for an interval with no missing intermediate points.',
            'The third set contains every point between any two of its members. Each other set omits at least one intermediate real number.',
          ),
          written(
            tex`Show that every continuous $f:[0,1]\to[0,1]$ has a fixed point.`,
            tex`Consider the connected image of $g(x)=f(x)-x$.`,
            tex`The continuous function $g$ satisfies $g(0)\ge0$ and $g(1)\le0$. Its image is an interval containing both endpoint values and therefore zero. For some $c\in[0,1]$ we have $g(c)=0$, so $f(c)=c$.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'complex',
    title: 'Complex analysis',
    lessons: [
      {
        title: 'The Cauchy–Riemann equations',
        minutes: 14,
        intro:
          'A complex derivative measures change along every possible direction with a single number. Compare the horizontal and vertical approaches first.',
        sections: [
          section(
            'Approach along two axes',
            tex`Write $z=x+iy$ and $f(z)=u(x,y)+iv(x,y)$. A real increment gives derivative $u_x+iv_x$. A purely imaginary increment gives $(u_y+iv_y)/i=v_y-iu_y$. Equating both expressions yields

$$\boxed{u_x=v_y,\qquad u_y=-v_x}.$$

These equations are necessary for complex differentiability at the point. Agreement on just two lines alone cannot guarantee a limit along every path.`,
          ),
          section(
            'Check the full linear approximation',
            tex`If $u,v$ are continuously differentiable near a point and the equations hold there, the real derivative at that point is

$$Df=\begin{pmatrix}u_x&-v_x\\v_x&u_x\end{pmatrix}.$$

This matrix represents multiplication by $u_x+iv_x$. The real approximation error is $o(|h|)$, so dividing by $h$ proves complex differentiability. A function complex differentiable throughout an open set is holomorphic there.`,
          ),
        ],
        example: example(
          tex`Where is $f(z)=|z|^2$ complex differentiable?`,
          tex`Here $u=x^2+y^2$ and $v=0$. The equations require $2x=0$ and $2y=0$. At zero, $|h|^2/h=\overline h\to0$. Thus the derivative exists only at zero and the function is holomorphic on no nonempty open set.`,
        ),
        questions: [
          choice(
            tex`For $f(z)=\overline z$, what are the horizontal and vertical difference quotients?`,
            ['Both $1$', '$1$ and $-1$', '$-1$ and $1$', 'Both $-1$'],
            1,
            'Conjugating a purely imaginary increment changes its sign.',
            tex`For real $h$ the quotient is $h/h=1$. For nonzero imaginary $h$ it is $-h/h=-1$. The two disagree at every point.`,
          ),
          written(
            tex`Find every harmonic conjugate $v$ on the plane for $u(x,y)=x^2-y^2$, meaning $u+iv$ is holomorphic.`,
            tex`Start with $v_y=u_x$ and allow the integration constant to depend on $x$.`,
            tex`Integrating $v_y=2x$ gives $v=2xy+C(x)$. The other equation $v_x=-u_y=2y$ forces $C'(x)=0$. Thus $v=2xy+C$ for real constants $C$, and $u+iv=z^2+iC$ confirms sufficiency.`,
          ),
        ],
      },
      {
        title: 'Cauchy’s integral formula',
        minutes: 15,
        intro:
          'A holomorphic function stores its interior values and derivatives along the boundary of a disk.',
        sections: [
          section(
            'Isolate one interior value',
            tex`Let $f$ be holomorphic on an open neighborhood of a closed disk and let $C$ be its counterclockwise boundary. For any interior point $a$,

$$f(a)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz.$$

To see the mechanism, shrink the contour to a tiny circle around $a$ using Cauchy’s theorem on the intervening region. With $z=a+re^{it}$ the normalized integral becomes the average of $f(a+re^{it})$. As $r\to0$ this converges to $f(a)$.`,
          ),
          section(
            'Extract a derivative',
            tex`Differentiate with respect to $a$ while it stays away from the contour. The denominator and its derivatives are uniformly controlled there, giving

$$\oint_C\frac{f(z)}{(z-a)^{n+1}}\,dz=\frac{2\pi i}{n!}f^{(n)}(a).$$

The derivative order is one less than the denominator exponent. Reversing orientation reverses the sign.`,
          ),
        ],
        example: example(
          tex`Evaluate $\oint_{|z|=2}e^z/(z-1)^3\,dz$ counterclockwise.`,
          tex`The point $1$ is inside the disk and $e^z$ is entire. Use the second derivative at $1$ since the power is three. The result is $2\pi i\,e/2!=\pi i e$.`,
        ),
        questions: [
          choice(
            tex`Find $\oint_{|z|=1}\cos z/(z-2)\,dz$ counterclockwise.`,
            [tex`$2\pi i\cos 2$`, tex`$2\pi i$`, tex`$-\pi i$`, '$0$'],
            3,
            'Locate the possible singularity before using the formula.',
            'The denominator vanishes only at $2$, outside the closed unit disk. Cauchy’s theorem for the holomorphic integrand gives zero.',
          ),
          written(
            tex`If $f$ is entire and $|f(z)|\le M$ everywhere, use circles of radius $R$ about $a$ to show $f$ is constant.`,
            'Bound the derivative integral by contour length times the maximum absolute integrand.',
            tex`Cauchy’s derivative formula gives $|f'(a)|\le(1/(2\pi))(2\pi R)M/R^2=M/R$. The estimate holds for arbitrarily large $R$, forcing $f'(a)=0$. This holds everywhere. Integrating the zero derivative along a line segment between any two points gives equal function values.`,
          ),
        ],
      },
      {
        title: 'Laurent series and residues',
        minutes: 16,
        intro:
          'Integrate a Laurent expansion around a circle and almost every power disappears. The surviving coefficient controls the entire integral.',
        sections: [
          section(
            'Pick out the surviving term',
            tex`On an annulus about $a$, a holomorphic function has a Laurent expansion $f(z)=\sum_{k=-\infty}^{\infty}c_k(z-a)^k$. Integrate term by term on a counterclockwise circle in the annulus. The substitution $z=a+re^{it}$ gives

$$\oint (z-a)^k\,dz=\begin{cases}2\pi i&k=-1,\\0&k\ne-1.\end{cases}$$

For an isolated singularity the coefficient $c_{-1}$ in the punctured neighborhood is the residue $\operatorname{Res}(f,a)$.`,
          ),
          section(
            'Add the local contributions',
            tex`Suppose $f$ is holomorphic on and inside a positively oriented simple piecewise smooth closed contour $C$, except at finitely many isolated interior points $a_j$. Remove small disks around them and apply Cauchy’s theorem to the remaining region. The integral around $C$ equals the sum around the small counterclockwise circles.

$$\oint_C f(z)\,dz=2\pi i\sum_j\operatorname{Res}(f,a_j)$$

At a simple pole the residue is $\lim_{z\to a}(z-a)f(z)$. For higher poles expand the numerator or use derivatives.`,
          ),
        ],
        example: example(
          tex`Compute $\oint_{|z|=2} z/(z^2+1)\,dz$ counterclockwise.`,
          tex`The simple poles $i,-i$ both lie inside. At $i$ cancellation leaves $z/(z+i)$ with value $1/2$. At $-i$ it leaves $z/(z-i)$ with value $1/2$. The residue sum is $1$, so the integral is $2\pi i$.`,
        ),
        questions: [
          choice(
            tex`What is the residue of $e^z/z^3$ at zero?`,
            ['$1/2$', '$1$', '$1/6$', '$0$'],
            0,
            'Which Taylor power becomes $z^{-1}$ after division by $z^3$?',
            tex`The $z^2/2!$ term in $e^z$ gives $1/(2z)$, so the residue is $1/2$.`,
          ),
          written(
            tex`Evaluate $\oint_{|z|=3}1/[z^2(z-1)]\,dz$ counterclockwise, accounting for both poles.`,
            'Expand $1/(z-1)$ in a geometric series near zero.',
            tex`For $|z|<1$, $1/(z-1)=-(1+z+z^2+\cdots)$. Dividing by $z^2$ gives residue $-1$ at zero. At the simple pole $1$, cancellation leaves $1/z^2$, with value $1$. Both poles are enclosed and their residues cancel, giving zero.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'probability',
    title: 'Probability',
    lessons: [
      {
        title: 'Conditioning and Bayes’ rule',
        minutes: 12,
        intro:
          'A factory runs two production lines. If a part fails inspection, how much should its failure change your belief about which line produced it?',
        sections: [
          section(
            'Restrict the sample space',
            tex`Conditioning on $B$ keeps only outcomes in $B$ and renormalizes their mass. For $P(B)>0$,

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$

Multiplying both sides by $P(B)$ gives the joint probability. Reversing the order of conditioning gives the same joint probability, so $P(A\mid B)P(B)=P(B\mid A)P(A)$ when the conditioning events have positive probability.`,
          ),
          section(
            'Account for every source',
            tex`Suppose $H_1,\dots,H_m$ are mutually exclusive and exhaustive hypotheses of positive probability. Sum the joint masses of observation $B$ under all hypotheses to compute its probability. For $P(B)>0$,

$$P(H_j\mid B)=\frac{P(B\mid H_j)P(H_j)}{\sum_k P(B\mid H_k)P(H_k)}.$$

A hypothesis can explain an observation well yet remain unlikely after the update if its prior probability is small.`,
          ),
        ],
        example: example(
          tex`Line A makes $80\%$ of parts with failure rate $1\%$. Line B makes the rest with failure rate $4\%$. What is the probability a failed part came from B?`,
          tex`Out of $10{,}000$ parts, expect $8{,}000(0.01)=80$ failures from A and $2{,}000(0.04)=80$ from B. The conditional probability is

$$\frac{0.2(0.04)}{0.8(0.01)+0.2(0.04)}=\frac12.$$

The higher failure rate exactly offsets the smaller production share.`,
        ),
        questions: [
          choice(
            tex`Suppose $P(A)=0.3$, $P(B)=0.5$, and $P(A\cap B)=0.12$. Find $P(A\mid B)$.`,
            ['$0.06$', '$0.24$', '$0.4$', '$0.8$'],
            1,
            'Divide the joint probability by the conditioning probability.',
            tex`$P(A\mid B)=0.12/0.5=0.24$. Dividing by $0.3$ instead would answer the reversed question.`,
          ),
          written(
            'Choose a fair coin or a double-headed coin with equal probability. Toss the chosen coin twice independently given its type. After two heads, find the probability the next toss is heads.',
            'Update the probability of each coin type before predicting toss three.',
            tex`The likelihoods of two heads are $1/4$ for the fair coin and $1$ for the double-headed coin. Their equal priors give posterior weights $1/5$ and $4/5$. The predictive probability is $(1/5)(1/2)+(4/5)(1)=9/10$.`,
          ),
        ],
      },
      {
        title: 'Conditional expectation',
        minutes: 15,
        intro:
          'If a forecast may use just one observed variable, the conditional mean gives the smallest possible average squared error.',
        sections: [
          section(
            'Average within each group',
            tex`Let $X$ have a finite second moment and $Y$ take finitely many values. For each $y$ of positive probability, define $m(y)=\mathbb E[X\mid Y=y]$. Then $m(Y)$ is a random variable. Averaging the group means with their actual probabilities gives the tower property.

$$\mathbb E[\mathbb E[X\mid Y]]=\sum_y m(y)P(Y=y)=\mathbb E[X]$$

Groups with twice the mass contribute twice as much when their means are equal.`,
          ),
          section(
            'Prove the prediction property',
            tex`For any real function $g$ of $Y$, split the error into $X-m(Y)$ and $m(Y)-g(Y)$. Their expected product vanishes because the first term has conditional mean zero and the second is fixed given $Y$. Therefore

$$\begin{aligned}
\mathbb E[(X-g(Y))^2]&=\mathbb E[(X-m(Y))^2]\\
&\quad+\mathbb E[(m(Y)-g(Y))^2].
\end{aligned}$$

The extra term is nonnegative and vanishes precisely when $g(Y)=m(Y)$ almost surely.`,
          ),
        ],
        example: example(
          tex`A process has two equally likely modes. In mode A, $X$ is equally likely to be $0$ or $2$. In mode B, it is equally likely to be $4$ or $6$. Compare prediction errors with and without the mode.`,
          tex`The conditional means are $1$ and $5$. Predicting by mode leaves a squared error of $1$ every time. Without observing the mode, the best constant is $3$, with mean squared error $(9+1+1+9)/4=5$. Knowing the mode reduces the error by $4$.`,
        ),
        questions: [
          choice(
            tex`If $P(Y=1)=1/4$, $P(Y=0)=3/4$, $m(1)=10$, and $m(0)=2$, what is $\mathbb E[X]$?`,
            ['$2$', '$6$', '$8$', '$4$'],
            3,
            'Weight each group mean by its probability.',
            tex`The tower property gives $10/4+3(2)/4=4$.`,
          ),
          written(
            tex`Use the prediction identity to derive $\operatorname{Var}(X)=\mathbb E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb E[X\mid Y])$ for finite-valued $Y$.`,
            tex`Set $g(Y)$ equal to the constant $\mathbb E[X]$.`,
            tex`With $g(Y)=\mathbb E[X]$, the left side is $\operatorname{Var}(X)$. The first term is the mean of the conditional squared residuals, hence $\mathbb E[\operatorname{Var}(X\mid Y)]$. By the tower property $\mathbb E[m(Y)]=\mathbb E[X]$, so the remaining term is $\operatorname{Var}(m(Y))$.`,
          ),
        ],
      },
      {
        title: 'Concentration of sample averages',
        minutes: 14,
        intro:
          'How many observations are enough for a reliable average if all you know about the noise is its variance?',
        sections: [
          section(
            'Turn a moment into a tail bound',
            tex`For $Z\ge0$ and $t>0$, the inequality $Z\ge t\mathbf 1_{\{Z\ge t\}}$ implies Markov’s bound $P(Z\ge t)\le\mathbb E[Z]/t$. Apply it to $Z=(X-\mu)^2$ with $\mu=\mathbb E[X]$ and $t=\varepsilon^2$.

$$P(|X-\mu|\ge\varepsilon)\le\frac{\operatorname{Var}(X)}{\varepsilon^2},\qquad \varepsilon>0$$

This is Chebyshev’s inequality. It requires a finite variance and makes no assumption of a bell-shaped distribution.`,
          ),
          section(
            'Let independent errors cancel',
            tex`For independent identically distributed observations with mean $\mu$ and variance $\sigma^2$, the sample mean $\overline X_n$ has variance $n\sigma^2/n^2=\sigma^2/n$ since covariances vanish. Hence

$$P(|\overline X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0.$$

This proves a finite-variance version of the weak law of large numbers. Halving the error tolerance in this bound requires four times as many observations for the same tail probability.`,
          ),
        ],
        example: example(
          tex`Independent measurements have common mean $\mu$ and standard deviation $2$. Find a sample size guaranteeing $P(|\overline X_n-\mu|\ge0.5)\le0.05$.`,
          tex`The bound is $4/(n\cdot0.25)=16/n$. Requiring $16/n\le0.05$ gives $n\ge320$. This is a sufficient size. The actual distribution might allow a smaller sample.`,
        ),
        questions: [
          choice(
            tex`For $100$ independent observations with common variance $9$, what is the standard deviation of the average?`,
            ['$0.09$', '$0.03$', '$0.3$', '$3$'],
            2,
            'First compute the variance, then take a square root.',
            tex`The variance equals $9/100=0.09$, so the standard deviation is $\sqrt{0.09}=0.3$.`,
          ),
          written(
            tex`Suppose $X_i=Z$ for every $i$, where $Z$ takes $-1$ and $1$ with equal probability. Does the average converge in probability to its mean? Identify where the variance calculation changes.`,
            'Work out the average as a random variable before taking any expectation.',
            tex`For every $n$, $\overline X_n=Z$ has mean zero and variance one. Thus $P(|\overline X_n|\ge1/2)=1$, preventing convergence in probability to zero. Each covariance is one, so all $n^2$ terms in the variance of the sum contribute equally.`,
          ),
        ],
      },
    ],
  },
  {
    id: 'optimization',
    title: 'Optimization',
    lessons: [
      {
        title: 'Convexity and global minima',
        minutes: 14,
        intro:
          'A single tangent plane can certify a global minimum. Convexity makes a local derivative informative everywhere.',
        sections: [
          section(
            'Compare a function with its chords',
            tex`A function $f$ on a convex domain is convex if every chord lies on or above its graph. For all points $x,y$ in the domain and $0\le t\le1$,

$$f((1-t)x+ty)\le(1-t)f(x)+tf(y).$$

If the inequality is strict for distinct points and interior weights, $f$ is strictly convex. Two distinct minimizers would then produce a midpoint with even smaller value, so at most one minimizer exists.`,
          ),
          section(
            'Use a supporting plane',
            tex`For a differentiable convex function on an open convex domain, subtract $f(x)$ from the chord inequality, divide by $t>0$, and let $t\downarrow0$. This gives

$$f(y)\ge f(x)+\nabla f(x)^T(y-x).$$

At a stationary point the linear term vanishes, so the function cannot be smaller elsewhere. For a twice continuously differentiable function, convexity is equivalent to a positive semidefinite Hessian everywhere, as can be checked along each line.`,
          ),
        ],
        example: example(
          tex`Classify the stationary point of $f(x,y)=x^2+xy+y^2-3x$.`,
          tex`Solve $2x+y=3$ and $x+2y=0$ to get $(2,-1)$. The Hessian $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ has eigenvalues $1,3$. Its positive definiteness gives strict convexity, so this point is the unique global minimizer with value $-3$.`,
        ),
        questions: [
          choice(
            tex`Which strictly convex function on $\mathbb R$ has no minimizer there?`,
            ['$e^x$', '$x^2$', '$(x-1)^4$', tex`$\cosh x$`],
            0,
            'Look for a lower bound approached only at infinity.',
            tex`The exponential is positive and tends to zero as $x\to-\infty$. Its second derivative is positive, yet its infimum is never attained.`,
          ),
          written(
            'Using the chord inequality, show that every local minimizer of a convex function on a convex domain is a global minimizer, even without differentiability.',
            'Join a supposed better point to the local minimizer and move a small distance along the segment.',
            tex`Let $x$ be a local minimizer and suppose $f(y)<f(x)$. Then for $0<t<1$, $f(x+t(y-x))\le(1-t)f(x)+tf(y)<f(x)$. The segment stays in the domain, and such points approach $x$ as $t\downarrow0$. This contradicts local minimality.`,
          ),
        ],
      },
      {
        title: 'Gradient descent and step size',
        minutes: 16,
        intro:
          'A steeper slope suggests a bigger correction. On a narrow quadratic valley, too large a correction can amplify the error at every step.',
        sections: [
          section(
            'Follow the steepest local drop',
            tex`The directional derivative along a unit vector $u$ is $\nabla f(x)^Tu$. By Cauchy–Schwarz it is smallest when $u$ points opposite a nonzero gradient. With step size $\eta>0$, gradient descent updates

$$x_{k+1}=x_k-\eta\nabla f(x_k).$$

The direction is chosen locally. To decide how far to move, we also need information about curvature.`,
          ),
          section(
            'Resolve the error into eigenvectors',
            tex`For $f(x)=\frac12 x^TAx-b^Tx$ with $A$ symmetric positive definite, the minimizer solves $Ax_*=b$. Subtract it from both sides of the update.

$$e_{k+1}=(I-\eta A)e_k,\qquad e_k=x_k-x_*.$$

In each orthonormal eigendirection, the error is multiplied by $1-\eta\lambda_j$. Every starting point converges exactly when all these factors have magnitude below one, equivalently $0<\eta<2/\lambda_{\max}$. A negative factor means the coordinate flips sides at each iteration.`,
          ),
        ],
        example: example(
          tex`For $f(x,y)=\tfrac12(x^2+9y^2)$ and $\eta=0.2$, track the iterates starting at $(1,1)$.`,
          tex`The gradient is $(x,9y)$, giving factors $0.8$ and $-0.8$. The first two iterates are $(0.8,-0.8)$ and $(0.64,0.64)$. In general $x_k=0.8^k$ and $y_k=(-0.8)^k$. The sign flips do not prevent convergence.`,
        ),
        questions: [
          choice(
            tex`A positive definite quadratic has largest Hessian eigenvalue $8$. Which positive step converges from every starting point?`,
            ['$0.5$', '$0.25$', '$1$', '$0.2$'],
            3,
            'Use a strict upper bound.',
            tex`The stability interval is $(0,2/8)=(0,0.25)$. At $0.25$ the largest-eigenvalue factor is $-1$, allowing an oscillation of constant magnitude.`,
          ),
          written(
            tex`For a positive definite quadratic with extreme eigenvalues $0<m<L$, find the constant step minimizing the worst magnitude of the error factors. Compute that magnitude.`,
            tex`The maximum of $|1-\eta\lambda|$ over $[m,L]$ occurs at an endpoint. Balance the two extremes with opposite signs.`,
            tex`For $\eta>0$ the maximum equals $\max(1-\eta m,\eta L-1)$. The first expression decreases and the second increases, so their intersection minimizes the maximum. Solving yields $\eta=2/(m+L)$ and worst factor $(L-m)/(L+m)$.`,
          ),
        ],
      },
      {
        title: 'Equality constraints and multipliers',
        minutes: 15,
        intro:
          'On a constraint curve, a minimizer can have a large gradient. What matters is whether any feasible direction still points downhill.',
        sections: [
          section(
            'Look along the tangent space',
            tex`Suppose $f,g$ are continuously differentiable and $g(x)=c$ with $\nabla g(x)\ne0$. A differentiable feasible curve $x(t)$ through $x$ satisfies $\nabla g(x)^T x'(0)=0$. At a constrained extremum $\nabla f(x)^T x'(0)$ must vanish too.

At a regular point the tangent space consists of all vectors perpendicular to $\nabla g$. Thus for some real multiplier $\lambda$,

$$\nabla f(x)=\lambda\nabla g(x),\qquad g(x)=c.$$`,
          ),
          section(
            'Classify the candidates',
            tex`The equations identify stationary candidates. Compare objective values, check points where the constraint gradient vanishes, and include any boundaries from additional restrictions. On a nonempty compact feasible set, continuity guarantees that both a minimum and a maximum occur. On an unbounded set, establish existence or use a separate global bound.`,
          ),
        ],
        example: example(
          tex`Find the extremes of $f(x,y)=xy$ on the unit circle.`,
          tex`The constraint gradient $(2x,2y)$ is never zero on the circle. Solve $y=2\lambda x$ and $x=2\lambda y$. Neither coordinate can be zero in these equations, hence $4\lambda^2=1$. With $y=x$ the value is $1/2$. With $y=-x$ it is $-1/2$. The circle is compact, so these are the global extremes.`,
        ),
        questions: [
          choice(
            tex`For the constraint $x+2y=5$, which nonzero vector is tangent to the feasible line?`,
            ['$(1,2)$', '$(2,-1)$', '$(1,-2)$', '$(0,1)$'],
            1,
            'A tangent has zero dot product with the normal.',
            tex`The normal is $(1,2)$. Only $(2,-1)$ gives $2+2(-1)=0$.`,
          ),
          written(
            tex`For $a\in\mathbb R^n$ with $a\ne0$, minimize $\|x\|^2$ subject to $a^Tx=b$. Prove that your candidate is the unique global minimizer.`,
            'Use the multiplier equation, then decompose any feasible vector into the candidate plus a tangent vector.',
            tex`The equations $2x=\lambda a$ and $a^Tx=b$ give $x_*=ba/\|a\|^2$. Any feasible $x=x_*+h$ satisfies $a^Th=0$. Since $x_*$ is parallel to $a$, $\|x\|^2=\|x_*\|^2+\|h\|^2\ge b^2/\|a\|^2$, with equality exactly when $h=0$.`,
          ),
        ],
      },
    ],
  },
]
