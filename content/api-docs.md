# 공식 문서 읽는 법
> 사전에 없는 함수를 만났을 때 직접 찾아 쓰는 방법.

## 찾는 곳

| 문서 | 주소 | 볼 때 |
|---|---|---|
| Unity Scripting API | [docs.unity3d.com/ScriptReference](https://docs.unity3d.com/ScriptReference/) | 함수의 정확한 뜻과 넣는 값 |
| Unity Manual | [docs.unity3d.com/Manual](https://docs.unity3d.com/Manual/) | 창과 설정 사용법 |
| Input System 등 패키지 | Package Manager에서 패키지를 고르고 **Documentation** | 패키지로 추가한 기능 |
| C# 문서 | [learn.microsoft.com/dotnet/csharp](https://learn.microsoft.com/ko-kr/dotnet/csharp/) | `List`, `string` 같은 C# 기능 |

편집기에서 함수 이름 위에 마우스를 올리면 짧은 설명이 바로 뜬다. 먼저 이것부터 본다.

## 함수 설명 읽기

문서에는 함수가 이런 모양으로 적혀 있다.

```text
public static Collider2D OverlapCircle(Vector2 point, float radius, int layerMask = DefaultRaycastLayers);
```

| 부분 | 뜻 |
|---|---|
| `static` | `Physics2D.OverlapCircle`처럼 **클래스 이름**으로 실행한다 |
| `Collider2D` | 돌려주는 결과. 이 자료형의 변수에 담는다 |
| `Vector2 point` | 첫 번째로 넣는 값. 위치다 |
| `float radius` | 두 번째로 넣는 값. 반지름이다 |
| `int layerMask = ...` | `=`가 있으면 넣지 않아도 된다 |

`static`이 없으면 `body.AddForce(...)`처럼 **변수 이름**으로 실행한다.

## 읽은 것을 코드로 옮기기

```csharp
Collider2D found = Physics2D.OverlapCircle(transform.position, 2f);
if (found != null)
{
    Debug.Log(found.name);
}
```

1. 결과의 자료형으로 변수를 만든다.
2. 순서대로 값을 넣는다.
3. 결과가 `null`일 수 있으면 먼저 확인한다.

## 자주 나오는 말

| 영어 | 뜻 |
|---|---|
| Properties | 읽거나 바꾸는 값 |
| Public Methods | 변수로 실행하는 함수 |
| Static Methods | 클래스 이름으로 실행하는 함수 |
| Messages | `Start`처럼 Unity가 실행하는 함수 |
| Parameters | 넣는 값 |
| Returns | 돌려주는 결과 |
| Obsolete, Deprecated | 이제 쓰지 않는 것. 안내된 새 함수를 쓴다 |

## 주의할 점

- 문서 왼쪽 위의 **Version**이 내 Unity와 같은지 확인한다. 이 가이드는 Unity 6(6000.2) 기준이다.
- 블로그나 영상의 코드가 안 되면 버전이 다른 경우가 많다.

| 예전 코드 | 지금 코드 |
|---|---|
| `body.velocity` | `body.linearVelocity` |
| `FindObjectOfType` | `FindFirstObjectByType` |
| `Input.GetAxis` | `Keyboard.current` ([키 입력](input.html)) |

## 관련 페이지

[코드 한 줄 읽는 법](syntax-line.html), [하고 싶은 것으로 찾기](how-to.html), [자주 나오는 오류](errors.html)
