def query_game(N, A, Q, P):
    arr = A[:]
    pos = {val: i for i, val in enumerate(arr)}

    reversed_flag = False
    result = []

    for query in P:
        t = query[0]
        if t == 1:
            reversed_flag = not reversed_flag
        elif t == 2:
            i, j = query[1], query[2]
            if reversed_flag:
                pi, pj = N - i, N - j
            else:
                pi, pj = i - 1, j - 1
            vi, vj = arr[pi], arr[pj]
            arr[pi], arr[pj] = vj, vi
            pos[vi], pos[vj] = pj, pi
        else:
            x = query[1]
            physical = pos[x]
            if reversed_flag:
                result.append(N - physical)
            else:
                result.append(physical + 1)

    return result


if __name__ == "__main__":
    T = int(input())
    for _ in range(T):
        N = int(input())
        A = list(map(int, input().split()))
        Q = int(input())
        P = [list(map(int, input().split())) for _ in range(Q)]

        out_ = query_game(N, A, Q, P)
        print(" ".join(map(str, out_)))
