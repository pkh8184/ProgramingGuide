# 손맛 살리기
> 규칙은 그대로 두고 반응을 더해 기분 좋게 만든다.

## 동작

행동 하나에 여러 반응을 겹친다. 코인을 얻을 때의 예시다.

| 단계 | 추가하는 것 | 이유 |
|---|---|---|
| 0 | 점수만 오른다 | 얻었는지 잘 모른다 |
| 1 | 소리 | 화면을 보지 않아도 안다 |
| 2 | 점수 글자가 커졌다 돌아온다 | 무엇이 바뀌었는지 보인다 |
| 3 | 작은 조각이 튄다 | 얻은 자리가 보인다 |
| 4 | 이어서 얻을수록 소리가 높아진다 | 더 얻고 싶어진다 |

## 커졌다 돌아오기

```csharp file
using UnityEngine;

public class Punch : MonoBehaviour
{
    [SerializeField] private float size = 1.3f;
    [SerializeField] private float returnSpeed = 10f;

    private Vector3 normalScale;

    private void Awake()
    {
        normalScale = transform.localScale;
    }

    public void Play()
    {
        transform.localScale = normalScale * size;
    }

    private void Update()
    {
        float rate = 1f - Mathf.Pow(0.5f, returnSpeed * Time.unscaledDeltaTime);
        transform.localScale = Vector3.Lerp(transform.localScale, normalScale, rate);
    }
}
```

`Mathf.Pow`를 쓰면 프레임 수가 달라도 돌아오는 빠르기가 같다. 1초에 절반으로 줄어드는 일을 10번 한다는 뜻이다.

연속으로 실행해도 계속 커지지 않는다. 항상 처음 크기에서 다시 계산한다.

## 이어질수록 높아지는 소리

```csharp file
using UnityEngine;

public class RisingSound : MonoBehaviour
{
    [SerializeField] private AudioSource speaker;
    [SerializeField] private AudioClip sound;
    [SerializeField] private float keepTime = 1f;

    private float lastTime = -10f;
    private int count;

    public void Play()
    {
        count = Time.time - lastTime <= keepTime ? count + 1 : 0;
        lastTime = Time.time;

        speaker.pitch = 1f + Mathf.Min(count, 10) * 0.05f;
        speaker.PlayOneShot(sound);
    }
}
```

`pitch`는 스피커 전체에 적용된다. 다른 소리와 섞이지 않게 `Audio Source`를 따로 둔다.

## 함께 쓰는 것

| 효과 | 페이지 |
|---|---|
| 화면 흔들기 | [카메라](camera.html) |
| 잠깐 멈춤 | [밀려나기와 잠깐 멈춤](gm-knockback.html) |
| 떠오르는 숫자 | [과제 26](task-26.html) |
| 조각이 튀는 효과 | [소리와 효과](sound.html) |

## 확인

- [ ] 소리를 끄고 해도 무슨 일이 생겼는지 보인다.
- [ ] 화면을 보지 않고 소리만 들어도 구분된다.

## 주의할 점

- 모든 행동에 큰 효과를 넣지 않는다. 자주 하는 일은 작게, 드문 일은 크게 한다.
- 화면 흔들기는 끌 수 있게 한다. 어지러움을 느끼는 사람이 있다.
- 규칙이 재미있는지 먼저 확인한다. 효과는 재미없는 규칙을 고치지 못한다.
