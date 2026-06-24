export const EXAMPLES = {
  spec: `A->B
A->C
B->D
C->E
E->F
X->Y
Y->Z
Z->X
P->Q
Q->R
G->H
G->H
G->I
hello
1->2
A->`,

  diamond: `A->B
A->C
B->D
C->D
D->E`,

  cycle: `A->B
B->C
C->A`,

  forest: `A->B
B->C
C->D
M->N
N->O
X->Y
P->Q
Q->P`
};