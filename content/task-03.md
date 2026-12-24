# 과제 3: 레벨별 경험치 표
> 반복문으로 표를 만들고 합계를 구한다.

## 만들 것

레벨 1~5에 필요한 경험치와 전체 합계를 출력한다. 필요한 경험치는 `레벨 × 레벨 × 50`이다.

## 조건

- [ ] `for`를 쓴다.
- [ ] 계산은 `GetNeedExp` 함수에서 한다.
- [ ] 마지막 레벨을 10으로 바꿔도 다른 줄은 고치지 않는다.

## 시작 코드

```csharp file
using UnityEngine;

public class ExpTableTask : MonoBehaviour
{
    [SerializeField] private int maxLevel = 5;

    private void Start()
    {
        // 여기에 작성
        // 목표: 레벨 1: 50, 레벨 2: 200, 레벨 3: 450, 레벨 4: 800, 레벨 5: 1250, 합계 2750
    }

    private int GetNeedExp(int level)
    {
        return 0;
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 레벨은 1부터 시작하고 `maxLevel`도 포함한다. 조건은 `level <= maxLevel`이다.
- 합계 변수는 `for` **앞**에 만든다. 안에 만들면 매번 0이 된다.

관련 페이지: [반복문](loop.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class ExpTableTask : MonoBehaviour
{
    [SerializeField] private int maxLevel = 5;

    private void Start()
    {
        int total = 0;
        for (int level = 1; level <= maxLevel; level++)
        {
            int need = GetNeedExp(level);
            total += need;
            Debug.Log($"레벨 {level}: {need}");
        }
        Debug.Log($"합계 {total}");
        // 출력: 레벨 1: 50, 레벨 2: 200, 레벨 3: 450, 레벨 4: 800, 레벨 5: 1250, 합계 2750
    }

    private int GetNeedExp(int level)
    {
        return level * level * 50;
    }
}
```

</details>

## 더 해보기

- 경험치 1000이 있을 때 몇 레벨까지 오르는지 구한다.
