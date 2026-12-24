# 격자 이동
> 한 번에 한 칸씩 움직인다. 퍼즐과 턴제 게임에 쓴다.

## 동작

키를 누르면 정확히 한 칸 움직인다. 움직이는 중에는 다른 입력을 받지 않고, 벽이 있으면 가지 않는다.

## 작성 방법

```csharp file
using System.Collections;
using UnityEngine;
using UnityEngine.InputSystem;

public class GridMove : MonoBehaviour
{
    [SerializeField] private float cellSize = 1f;
    [SerializeField] private float moveTime = 0.12f;
    [SerializeField] private LayerMask wallLayer;

    private bool isMoving;
    private int moveCount;

    private void Update()
    {
        if (isMoving)
        {
            return;
        }

        Vector2 way = ReadWay();
        if (way == Vector2.zero)
        {
            return;
        }

        Vector2 goal = (Vector2)transform.position + way * cellSize;
        if (Physics2D.OverlapPoint(goal, wallLayer) == null)
        {
            StartCoroutine(MoveTo(goal));
        }
    }

    private Vector2 ReadWay()
    {
        if (Keyboard.current.wKey.isPressed) return Vector2.up;
        if (Keyboard.current.sKey.isPressed) return Vector2.down;
        if (Keyboard.current.dKey.isPressed) return Vector2.right;
        if (Keyboard.current.aKey.isPressed) return Vector2.left;
        return Vector2.zero;              // 한 번에 한 방향만. 대각선은 없다
    }

    private IEnumerator MoveTo(Vector2 goal)
    {
        isMoving = true;
        Vector3 start = transform.position;
        for (float t = 0f; t < moveTime; t += Time.deltaTime)
        {
            transform.position = Vector3.Lerp(start, goal, t / moveTime);
            yield return null;
        }
        transform.position = goal;        // 칸에 정확히 맞춘다
        isMoving = false;
        moveCount++;
        Debug.Log($"{moveCount}번 이동");
    }
}
```

마지막에 위치를 맞추지 않으면 조금씩 어긋나 나중에는 칸 사이에 서게 된다.

## 상자 밀기

앞에 상자가 있으면 상자의 다음 칸을 확인한다.

| 앞 칸 | 그다음 칸 | 결과 |
|---|---|---|
| 비어 있음 | - | 움직인다 |
| 벽 | - | 움직이지 않는다 |
| 상자 | 비어 있음 | 상자와 함께 움직인다 |
| 상자 | 벽이나 상자 | 움직이지 않는다 |

## 확인

- [ ] 여러 번 움직여도 위치가 정확히 칸에 맞는다.
- [ ] 벽 앞에서 눌러도 움직이지 않는다.
- [ ] 누르고 있으면 계속 간다.

## 주의할 점

- 한 번 누를 때마다 한 칸만 가려면 `isPressed`를 `wasPressedThisFrame`으로 바꾼다.
- 벽의 가운데를 칸의 가운데에 맞춘다. 반 칸 어긋나면 벽을 찾지 못한다.
