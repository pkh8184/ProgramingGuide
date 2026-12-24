# 3개 맞추기 규칙
> 같은 색 세 개를 찾아 지우고 위의 칸을 내린다.

## 동작

찾기 → 지우기 → 내리기 → 채우기를 더 찾을 것이 없을 때까지 반복한다. 화면 없이 숫자만으로 규칙을 먼저 만든다.

## 찾기

0은 빈칸, 1부터는 색이다. 왼쪽과 가운데와 오른쪽이 같으면 셋을 표시한다. 세로도 같다.

```csharp file
using UnityEngine;

public class MatchFinder : MonoBehaviour
{
    private readonly int[,] board =
    {
        { 1, 1, 1, 2 },
        { 2, 3, 1, 2 },
        { 3, 3, 1, 2 }
    };

    private void Start()
    {
        bool[,] matched = Find(board);
        Debug.Log(Count(matched));
        // 출력: 8
    }

    private bool[,] Find(int[,] cells)
    {
        int rows = cells.GetLength(0);
        int columns = cells.GetLength(1);
        bool[,] matched = new bool[rows, columns];

        for (int row = 0; row < rows; row++)
        {
            for (int column = 0; column < columns; column++)
            {
                Mark(cells, matched, row, column, 0, 1);    // 가로
                Mark(cells, matched, row, column, 1, 0);    // 세로
            }
        }
        return matched;
    }

    private void Mark(int[,] cells, bool[,] matched, int row, int column, int down, int right)
    {
        int lastRow = row + down * 2;
        int lastColumn = column + right * 2;
        if (lastRow >= cells.GetLength(0) || lastColumn >= cells.GetLength(1))
        {
            return;
        }

        int color = cells[row, column];
        if (color != 0 && color == cells[row + down, column + right] && color == cells[lastRow, lastColumn])
        {
            for (int i = 0; i < 3; i++)
            {
                matched[row + down * i, column + right * i] = true;
            }
        }
    }

    private int Count(bool[,] matched)
    {
        int count = 0;
        foreach (bool isMatched in matched)
        {
            if (isMatched)
            {
                count++;
            }
        }
        return count;
    }
}
```

1이 다섯 칸, 2가 세 칸이라 8이다. 가로와 세로가 겹치는 칸은 한 번만 센다.

찾으면서 바로 지우지 않는다. 먼저 지우면 겹치는 세로줄을 찾을 수 없다.

## 내리기

한 줄을 아래에서 위로 보며, 빈칸이 아닌 것을 아래부터 채운다.

```csharp file
using UnityEngine;

public class ColumnDrop : MonoBehaviour
{
    private void Start()
    {
        int[] column = { 5, 0, 7, 0 };     // 앞이 위쪽
        Drop(column);
        foreach (int cell in column)
        {
            Debug.Log(cell);
        }
        // 출력: 0, 0, 5, 7
    }

    private void Drop(int[] column)
    {
        int target = column.Length - 1;    // 다음에 채울 칸
        for (int i = column.Length - 1; i >= 0; i--)
        {
            if (column[i] != 0)
            {
                int color = column[i];
                column[i] = 0;
                column[target] = color;
                target--;
            }
        }
    }
}
```

남은 0에 `Random.Range(1, 색의 수 + 1)`을 넣으면 채우기가 끝난다.

## 화면에 붙이는 순서

1. 숫자 규칙이 모두 맞는지 먼저 확인한다.
2. 칸마다 `SpriteRenderer`를 만들고 숫자에 맞는 색을 보여 준다.
3. 칸을 눌러 옆 칸과 바꾼다. 맞는 것이 없으면 되돌린다.
4. 마지막에 움직임과 소리를 넣는다.

## 확인

- [ ] 네 개, 다섯 개가 이어져도 모두 지워진다.
- [ ] 내린 뒤에 새로 맞는 것이 있으면 다시 지운다.

## 주의할 점

- 시작할 때 이미 맞는 것이 없게 한다. `Count`가 0이 될 때까지 다시 만든다.
- 더 움직일 곳이 없으면 판을 섞는다.
