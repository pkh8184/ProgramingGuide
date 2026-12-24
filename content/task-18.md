# 과제 18: 마우스 방향으로 쏘기
> 총알 프리팹을 만들고 정해진 간격으로 발사한다.

## 만들 것

마우스 왼쪽 버튼을 누르고 있으면 마우스 방향으로 총알이 계속 나간다.

## 장면 준비

1. 크기 0.2의 `Circle`에 `Rigidbody 2D`를 붙이고 `Gravity Scale`을 0으로 한다.
2. `BulletTask.cs`를 붙여 프리팹으로 만들고 장면에서는 지운다.
3. 플레이어에 `ShootTask.cs`를 붙이고 총알 프리팹을 연결한다.

## 조건

- [ ] 누르고 있으면 0.2초마다 한 발씩 나간다.
- [ ] 마우스가 가까이 있어도 총알의 빠르기는 같다.
- [ ] 총알은 3초 뒤 없어진다.
- [ ] 총알의 빠르기는 총알 스크립트가 정한다.

<details class="answer"><summary>힌트 보기</summary>

- 방향은 `마우스 위치 - 내 위치`이고, `normalized`로 길이를 1로 만든다.
- `Vector2`로 바꿔 계산한다. 카메라의 z가 섞이면 빠르기가 달라진다.

관련 페이지: [마우스와 클릭](mouse.html), [프리팹과 생성](prefab.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`BulletTask.cs`

```csharp file task18
using UnityEngine;

public class BulletTask : MonoBehaviour
{
    [SerializeField] private float speed = 12f;
    [SerializeField] private float lifeTime = 3f;

    public void Shoot(Vector2 way)
    {
        GetComponent<Rigidbody2D>().linearVelocity = way * speed;
        Destroy(gameObject, lifeTime);
    }
}
```

`ShootTask.cs`

```csharp file task18
using UnityEngine;
using UnityEngine.InputSystem;

public class ShootTask : MonoBehaviour
{
    [SerializeField] private BulletTask bulletPrefab;
    [SerializeField] private float interval = 0.2f;

    private Camera mainCamera;
    private float nextShotTime;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    private void Update()
    {
        if (Mouse.current.leftButton.isPressed && Time.time >= nextShotTime)
        {
            nextShotTime = Time.time + interval;
            BulletTask bullet = Instantiate(bulletPrefab, transform.position, Quaternion.identity);
            bullet.Shoot(GetAim());
        }
    }

    private Vector2 GetAim()
    {
        Vector2 screen = Mouse.current.position.ReadValue();
        Vector2 world = mainCamera.ScreenToWorldPoint(screen);
        return (world - (Vector2)transform.position).normalized;
    }
}
```

</details>

## 더 해보기

- 한 번에 세 발을 부채꼴로 쏜다. `Quaternion.Euler(0f, 0f, 15f) * way`로 방향을 돌린다.
- 총알을 [오브젝트 풀](object-pool.html)로 바꾼다.
