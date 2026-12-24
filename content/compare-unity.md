# 비교: Unity 기능
> 이동, 찾기, 생성, 저장처럼 방법이 여러 개인 기능을 비교한다.

추천 열의 방법을 기본으로 쓰고, 이유가 있을 때만 다른 방법을 쓴다.

## 이동

| 방법 | 벽에 막힘 | 추천 상황 |
|---|---|---|
| `transform.position` | 안 됨 | 배경, 단순한 적, UI가 아닌 장식 |
| `Rigidbody2D.MovePosition` | 됨 (Body Type이 Dynamic일 때) | 내려다보는 게임, 움직이는 발판 |
| `Rigidbody2D.linearVelocity` | 됨 | **대부분의 플레이어**, 점프가 있는 게임 |
| `Rigidbody2D.AddForce` | 됨 | 점프, 폭발에 밀려남, 공 |

`linearVelocity`는 Unity 6의 이름이다. 이전 버전과 옛 자료에서는 `velocity`라고 쓴다.

## 다른 게임오브젝트 찾기

| 방법 | 속도 | 실수 가능성 | 추천 상황 |
|---|---|---|---|
| `[SerializeField]` 연결 | 가장 빠르다 | 연결을 빠뜨리면 바로 안다 | **장면에 함께 있을 때** |
| 만들 때 전달 | 빠르다 | 낮다 | 프리팹을 만든 직후 |
| `GetComponent` | 보통 | 낮다 | 같은 게임오브젝트. `Awake`에서 한 번 |
| `FindWithTag` | 느리다 | 태그 철자를 틀릴 수 있다 | `Start`에서 한 번 |
| `FindFirstObjectByType` | 느리다 | 여러 개면 무엇이 나올지 모른다 | 임시 확인용 |

만들 때 전달하는 방법은 다음과 같다. `Find`가 필요 없어진다.

```csharp file pass
using UnityEngine;

public class Chaser : MonoBehaviour
{
    private Transform target;

    public void SetTarget(Transform newTarget)
    {
        target = newTarget;
    }

    private void Update()
    {
        transform.position = Vector3.MoveTowards(
            transform.position, target.position, 2f * Time.deltaTime);
    }
}
```

```csharp file pass
using UnityEngine;

public class ChaserSpawner : MonoBehaviour
{
    [SerializeField] private Chaser prefab;
    [SerializeField] private Transform player;

    private void Start()
    {
        Chaser created = Instantiate(prefab, transform.position, Quaternion.identity);
        created.SetTarget(player);
    }
}
```

프리팹 변수의 자료형을 `GameObject` 대신 `Chaser`로 하면 만든 뒤 바로 함수를 쓸 수 있다.

## 시간 다루기

| 방법 | 추천 상황 |
|---|---|
| `Update`와 시간 변수 | 반복되는 일, 도중에 간격이 바뀌는 일 |
| [코루틴](coroutine.html) | 순서가 있는 일 |
| `Destroy(게임오브젝트, 시간)` | 없애기만 할 때 |

## 만들고 없애기

| 방법 | 장점 | 단점 | 추천 상황 |
|---|---|---|---|
| `Instantiate` / `Destroy` | 간단하다 | 자주 하면 끊길 수 있다 | 몇 초에 하나 |
| [오브젝트 풀](object-pool.html) | 끊김이 적다 | 상태를 직접 되돌려야 한다 | 1초에 수십 개. 총알, 효과 |

## 저장

| 방법 | 장점 | 단점 | 추천 상황 |
|---|---|---|---|
| `PlayerPrefs` | 한 줄로 끝난다 | 종류가 많아지면 관리가 어렵다 | 소리 크기, 최고 점수 |
| [JSON 파일](save-data.html) | 여러 데이터를 한 번에 저장한다 | 코드가 더 필요하다 | **게임 진행 저장** |
| [ScriptableObject](scriptable-object.html) | Unity에서 편하게 편집한다 | 완성된 게임에서 바꾼 값은 저장되지 않는다 | 아이템, 몬스터 설정 |

## 입력

| 방법 | 장점 | 추천 상황 |
|---|---|---|
| `Keyboard.current` | 가장 짧다 | 배우는 단계, 혼자 쓰는 도구 |
| `InputAction` | 키 변경과 게임패드 지원이 쉽다 | **배포할 게임** |
| `Input.GetKey` | 옛 자료가 많다 | 새 프로젝트에서는 쓰지 않는다 |

`InputAction`은 Inspector에서 키를 정한다. 항목 옆의 **+**를 눌러 키를 추가한다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class JumpAction : MonoBehaviour
{
    [SerializeField] private InputAction jump;

    private void OnEnable()
    {
        jump.Enable();
    }

    private void OnDisable()
    {
        jump.Disable();
    }

    private void Update()
    {
        if (jump.WasPressedThisFrame())
        {
            Debug.Log("점프");
        }
    }
}
```
