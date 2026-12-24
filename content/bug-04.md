# 버그 4: 반복 중에 삭제하기
> 앞에서부터 지우면 건너뛰는 칸이 생긴다.

## 증상

체력이 0인 적을 목록에서 지운다. 살아 있는 적은 하나인데 목록에 둘이 남는다. 죽은 적의 위치에 따라 될 때도 있다.

## 문제 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class DeadCleaner : MonoBehaviour
{
    private readonly List<int> enemyHps = new List<int> { 0, 0, 30, 0 };

    private void Start()
    {
        RemoveDead();
        Debug.Log($"남은 적 {enemyHps.Count}");
        // 목표: 남은 적 1
        // 출력: 남은 적 2
    }

    private void RemoveDead()
    {
        for (int i = 0; i < enemyHps.Count; i++)
        {
            if (enemyHps[i] <= 0)
            {
                enemyHps.RemoveAt(i);
            }
        }
    }
}
```

## 확인하는 방법

종이에 `i`와 목록을 한 줄씩 적는다. 코드를 실행하는 것보다 빨리 보인다.

| `i` | 그 순간의 목록 | 한 일 |
|---|---|---|
| 0 | 0, 0, 30, 0 | 0번을 지운다 |
| 1 | 0, 30, 0 | 30을 확인한다 |
| 2 | 직접 적어 본다 | |

<details class="answer"><summary>힌트 보기</summary>

- 0번을 지우면 원래 1번에 있던 적은 몇 번으로 가는가?
- 그다음에 확인하는 번호는 몇 번인가?
- 뒤에서부터 지우면 아직 확인하지 않은 칸의 번호가 바뀌는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

지우면 뒤의 칸이 한 칸씩 앞으로 온다. 그런데 `i`는 1 늘어나므로 당겨진 칸을 건너뛴다.

뒤에서부터 지우면 번호가 바뀌는 것은 **이미 확인한 칸**뿐이다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class DeadCleaner : MonoBehaviour
{
    private readonly List<int> enemyHps = new List<int> { 0, 0, 30, 0 };

    private void Start()
    {
        RemoveDead();
        Debug.Log($"남은 적 {enemyHps.Count}");
        // 출력: 남은 적 1
    }

    private void RemoveDead()
    {
        for (int i = enemyHps.Count - 1; i >= 0; i--)
        {
            if (enemyHps[i] <= 0)
            {
                enemyHps.RemoveAt(i);
            }
        }
    }
}
```

</details>

## foreach로 지우면

`foreach` 안에서 목록에 넣거나 지우면 결과가 틀리는 대신 오류로 멈춘다.

```
InvalidOperationException: Collection was modified; enumeration operation may not execute.
```

## 같은 실수가 나는 곳

- 적이 죽으면서 스스로 `enemies.Remove(this)`를 한다. 폭탄이 `foreach`로 적을 때리는 중이면 위 오류가 난다.
- 시간이 끝난 버프를 지우다가 바로 뒤의 버프가 한 프레임 늦게 끝난다.
- `Dictionary`를 `foreach`로 돌면서 `Remove`한다. 지울 키를 다른 리스트에 모은 뒤, 반복이 끝나고 지운다.
