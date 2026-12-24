# 메모리
> 앱이 갑자기 꺼지거나 순간적으로 멈추는 것을 막는다.

## 두 가지 문제

| 증상 | 원인 | 줄일 것 |
|---|---|---|
| 가끔 한 번씩 멈칫한다 | 버려진 메모리(가비지)를 정리한다 | 매 프레임 새로 만드는 것 |
| 앱이 갑자기 꺼진다 | 메모리를 너무 많이 쓴다 | 그림과 소리의 용량 |

## 가비지 줄이기

가비지는 다 쓰고 버려진 데이터다. 쌓이면 C#이 정리하는데, 이때 게임이 멈칫할 수 있다.

| 만드는 것 | 대신 할 것 |
|---|---|
| `Update`에서 `"점수 " + score` | 값이 바뀔 때만 만든다 |
| `Update`에서 `new List` | 한 번 만들고 `Clear`로 비워 다시 쓴다 |
| 총알 `Instantiate`, `Destroy` | [오브젝트 풀](object-pool.html) |
| `Update`에서 LINQ | `for`로 바꾼다 |
| 반복해서 `new WaitForSeconds` | 변수에 담아 다시 쓴다 |
| `GetComponents` 결과 배열 | 리스트를 넣는 방식으로 부른다 |

```csharp file
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class LessGarbage : MonoBehaviour
{
    [SerializeField] private ContactFilter2D filter;

    private readonly List<Collider2D> found = new List<Collider2D>();
    private readonly WaitForSeconds wait = new WaitForSeconds(0.2f);

    private IEnumerator Start()
    {
        while (true)
        {
            // 같은 리스트를 계속 다시 쓴다
            int count = Physics2D.OverlapCircle(transform.position, 3f, filter, found);
            Debug.Log(count);
            yield return wait;
        }
    }
}
```

`int`, `float`, `Vector3` 같은 값은 함수 안에서 만들어도 가비지가 되지 않는다.

## 그림 용량

그림 파일의 크기가 아니라 **가로 x 세로**가 메모리를 정한다. 1024 x 1024 그림 하나는 다음과 같다.

| 압축 방식 | 메모리 | 쓰는 곳 |
|---|---|---|
| 압축 없음 (RGBA 32) | 4MB | 거의 쓰지 않는다 |
| ASTC 4x4 | 1MB | 글자, 선명해야 하는 UI |
| ASTC 6x6 | 약 0.45MB | 캐릭터, 일반 그림 |
| ASTC 8x8 | 0.25MB | 배경 |

그림을 고르고 Inspector의 **Android 탭**에서 정한다. **Max Size**는 화면에 보이는 크기에 맞춰 줄인다.

## 소리 용량

| Load Type | 메모리 | CPU | 쓰는 곳 |
|---|---|---|---|
| Decompress On Load | 많다 | 적다 | 짧은 효과음 |
| Compressed In Memory | 중간 | 중간 | 긴 효과음, 대사 |
| Streaming | 적다 | 많다 | 배경음악 |

효과음은 **Force To Mono**를 켜면 스테레오 소리의 용량이 절반이 된다.

## 불러오고 내보내기

- 장면을 바꾸면 이전 장면의 게임오브젝트는 없어진다.
- `DontDestroyOnLoad`와 `static` 변수가 들고 있는 그림은 계속 남는다.
- 장면이 연결한 것은 쓰지 않아도 모두 불러온다. 큰 그림을 한 장면에 다 연결하지 않는다.

```csharp file
using System.Collections;
using UnityEngine;

public class UnloadExample : MonoBehaviour
{
    // 큰 화면을 닫은 뒤, 로딩 중에만 실행한다
    public IEnumerator Clean()
    {
        yield return Resources.UnloadUnusedAssets();
    }
}
```

그림이 아주 많아지면 필요할 때만 불러오는 **Addressables** 패키지를 쓴다. 작은 게임에는 필요 없다.

## 지금 쓰는 양 확인

```csharp file
using UnityEngine;
using UnityEngine.Profiling;

public class MemoryLog : MonoBehaviour
{
    public void Print()
    {
        long bytes = Profiler.GetTotalAllocatedMemoryLong();
        Debug.Log($"{bytes / 1024 / 1024}MB");
    }
}
```

자세히 보려면 Package Manager에서 **Memory Profiler**를 설치한다. 어떤 그림이 얼마나 쓰는지 보여 준다.
