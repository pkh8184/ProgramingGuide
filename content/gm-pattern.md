# 탄막 패턴
> 각도를 계산해 부채꼴, 원, 나선 모양으로 쏜다.

## 동작

모든 패턴은 **어느 각도로 쏠까**를 정하는 일이다. 각도 하나로 쏘는 함수를 만들고 여러 번 실행한다.

## 각도 계산

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class AngleExample : MonoBehaviour
{
    private void Start()
    {
        foreach (float angle in GetFan(90f, 40f, 5))
        {
            Debug.Log(angle);
        }
        // 출력: 70, 80, 90, 100, 110
    }

    private List<float> GetFan(float center, float width, int count)
    {
        List<float> angles = new List<float>();
        float step = count > 1 ? width / (count - 1) : 0f;
        float first = count > 1 ? center - width / 2f : center;
        for (int i = 0; i < count; i++)
        {
            angles.Add(first + step * i);
        }
        return angles;
    }
}
```

0도가 오른쪽, 90도가 위쪽이다. 한 발이면 가운데로만 쏜다.

## 작성 방법

총알 프리팹에는 `Rigidbody 2D`(Gravity Scale 0)가 있어야 한다.

```csharp file
using System.Collections;
using UnityEngine;

public class PatternShooter : MonoBehaviour
{
    [SerializeField] private Rigidbody2D bulletPrefab;
    [SerializeField] private float bulletSpeed = 4f;

    private IEnumerator Start()
    {
        while (true)
        {
            FireCircle(12);
            yield return new WaitForSeconds(1.5f);
            yield return StartCoroutine(FireSpiral(36, 15f, 0.05f));
            yield return new WaitForSeconds(1.5f);
        }
    }

    private void FireCircle(int count)
    {
        for (int i = 0; i < count; i++)
        {
            Fire(360f / count * i);
        }
    }

    private IEnumerator FireSpiral(int count, float step, float interval)
    {
        for (int i = 0; i < count; i++)
        {
            Fire(step * i);
            yield return new WaitForSeconds(interval);
        }
    }

    private void Fire(float angle)
    {
        Quaternion rotation = Quaternion.Euler(0f, 0f, angle);
        Rigidbody2D bullet = Instantiate(bulletPrefab, transform.position, rotation);
        bullet.linearVelocity = rotation * Vector2.right * bulletSpeed;
        Destroy(bullet.gameObject, 6f);
    }
}
```

`rotation * Vector2.right`는 오른쪽 방향을 그 각도만큼 돌린 방향이다.

## 숫자 정하기

| 패턴 | 바꿀 값 | 어렵게 만드는 방법 |
|---|---|---|
| 원 | `count` | 수를 늘려 틈을 좁힌다 |
| 나선 | `step` | 360의 약수를 피하면 줄이 계속 바뀐다 |
| 부채꼴 | `width` | 넓히고 가운데를 플레이어에게 맞춘다 |

## 확인

- [ ] 원의 간격이 모두 같다.
- [ ] 총알이 화면 밖에서 없어진다.

## 주의할 점

- 피할 길이 항상 있어야 한다. 만든 사람이 직접 피해 본다.
- 총알이 수백 발이면 `Destroy` 대신 [오브젝트 풀](object-pool.html)을 쓴다.
- 플레이어가 맞는 범위는 그림보다 작게 한다.
