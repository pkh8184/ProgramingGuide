# 모아 쏘기
> 누른 시간에 따라 공격이 강해진다.

## 동작

누르고 있으면 힘이 모이고 떼면 나간다. 1초를 넘게 모아도 더 강해지지 않는다.

## 작성 방법

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class ChargeShot : MonoBehaviour
{
    [SerializeField] private Rigidbody2D bulletPrefab;
    [SerializeField] private Transform gauge;
    [SerializeField] private float fullTime = 1f;
    [SerializeField] private float minSpeed = 6f;
    [SerializeField] private float maxSpeed = 18f;

    private float charge;       // 0은 시작, 1은 가득

    private void Update()
    {
        if (Mouse.current.leftButton.isPressed)
        {
            charge = Mathf.Clamp01(charge + Time.deltaTime / fullTime);
        }
        else if (Mouse.current.leftButton.wasReleasedThisFrame)
        {
            Shoot();
            charge = 0f;
        }
        gauge.localScale = new Vector3(charge, 0.1f, 1f);
    }

    private void Shoot()
    {
        Rigidbody2D bullet = Instantiate(bulletPrefab, transform.position, Quaternion.identity);
        bullet.linearVelocity = transform.right * Mathf.Lerp(minSpeed, maxSpeed, charge);
        bullet.transform.localScale = Vector3.one * Mathf.Lerp(0.2f, 0.6f, charge);
        Destroy(bullet.gameObject, 3f);
    }
}
```

`gauge`는 플레이어 위에 놓은 `Square`다. 가로 크기로 모은 양을 보여 준다.

모은 양을 0~1로 두면 속도, 크기, 데미지를 모두 `Mathf.Lerp`로 구할 수 있다.

## 단계로 나누기

```csharp file
using UnityEngine;

public class ChargeLevel : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(GetDamage(0.3f));
        Debug.Log(GetDamage(0.7f));
        Debug.Log(GetDamage(1f));
        // 출력: 10, 25, 60
    }

    private int GetDamage(float charge)
    {
        if (charge >= 1f)
        {
            return 60;
        }
        return charge >= 0.5f ? 25 : 10;
    }
}
```

| 방식 | 느낌 |
|---|---|
| 조금씩 증가 | 자연스럽다. 언제 떼도 손해가 적다 |
| 단계별 증가 | 가득 모을 이유가 뚜렷하다. 단계마다 색이나 소리로 알린다 |

## 확인

- [ ] 짧게 눌러도 약한 총알이 나간다.
- [ ] 1초 넘게 눌러도 더 커지지 않는다.

## 주의할 점

- 모으는 동안 아무 변화가 없으면 고장으로 보인다. 게이지나 색을 꼭 넣는다.
- 1초 모은 공격은 1초 동안 쏜 일반 공격보다 강해야 쓸 이유가 생긴다.
