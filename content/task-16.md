# 과제 16: 왕복하는 발판
> 두 지점 사이를 오가며 끝에서 잠시 멈춘다.

## 만들 것

A와 B를 오가는 발판이다. 도착하면 1초 쉬고 돌아간다.

## 장면 준비

1. `Square`를 만들어 이름을 `Platform`, 크기를 (3, 0.5)로 한다.
2. 빈 게임오브젝트 `PointA`, `PointB`를 떨어뜨려 놓는다. **발판의 자식으로 넣지 않는다.**
3. `PlatformTask.cs`를 발판에 붙이고 두 지점을 연결한다.

## 조건

- [ ] 지점을 옮기면 길도 바뀐다. 좌표를 코드에 적지 않는다.
- [ ] 정확히 도착한 뒤에 쉰다. 떨리지 않는다.
- [ ] 빠르기와 쉬는 시간을 Inspector에서 바꾼다.

<details class="answer"><summary>힌트 보기</summary>

- 코루틴 안에서 `while (true)`로 가기 → 쉬기 → 목표 바꾸기를 반복한다.
- `Vector3.MoveTowards`는 목표를 지나치지 않아 `==`로 도착을 확인할 수 있다.

관련 페이지: [코루틴](coroutine.html), [24일: 코루틴 잇기와 멈추기](fn-24.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections;
using UnityEngine;

public class PlatformTask : MonoBehaviour
{
    [SerializeField] private Transform pointA;
    [SerializeField] private Transform pointB;
    [SerializeField] private float speed = 2f;
    [SerializeField] private float waitTime = 1f;

    private void Start()
    {
        transform.position = pointA.position;
        StartCoroutine(Patrol());
    }

    private IEnumerator Patrol()
    {
        Transform goal = pointB;
        while (true)
        {
            yield return StartCoroutine(MoveTo(goal));
            yield return new WaitForSeconds(waitTime);
            goal = goal == pointA ? pointB : pointA;
        }
    }

    private IEnumerator MoveTo(Transform goal)
    {
        while (transform.position != goal.position)
        {
            transform.position = Vector3.MoveTowards(transform.position, goal.position, speed * Time.deltaTime);
            yield return null;
        }
    }
}
```

</details>

## 더 해보기

- 지점을 배열로 바꿔 세 곳 이상을 차례로 돌게 한다.
- 플레이어가 위에 서면 함께 움직이게 한다. 닿는 동안 `SetParent`를 쓴다.
