# 소리와 효과
> 효과음, 배경 음악, 파티클을 재생한다.

## 구성 요소

| 이름 | 역할 |
|---|---|
| Audio Clip | 소리 파일 |
| Audio Source | 소리를 재생하는 컴포넌트 |
| Audio Listener | 소리를 듣는 귀. 보통 카메라에 하나 있다 |

## 소리 관리 스크립트

여러 곳에서 쓰므로 소리를 재생하는 게임오브젝트 하나를 두고 모두가 여기에 요청한다.

```csharp file sound
using UnityEngine;

public class SoundManager : MonoBehaviour
{
    public static SoundManager Instance { get; private set; }

    [SerializeField] private AudioSource music;
    [SerializeField] private AudioSource effects;

    private void Awake()
    {
        if (Instance != null)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    public void PlayEffect(AudioClip clip)
    {
        effects.PlayOneShot(clip);
    }

    public void SetMusicVolume(float volume)
    {
        music.volume = volume;
    }
}
```

```csharp file sound
using UnityEngine;

public class CoinSound : MonoBehaviour
{
    [SerializeField] private AudioClip clip;
    [SerializeField] private ParticleSystem effectPrefab;

    public void Play()
    {
        SoundManager.Instance.PlayEffect(clip);

        ParticleSystem effect = Instantiate(effectPrefab, transform.position, Quaternion.identity);
        Destroy(effect.gameObject, 2f);
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `Instance` | 하나뿐인 SoundManager를 어디서나 쓰게 한다. 이런 구조를 **싱글턴**이라고 한다 |
| `Awake`의 확인 | 이미 있으면 새로 생긴 쪽을 없앤다 |
| `DontDestroyOnLoad` | 장면이 바뀌어도 없어지지 않는다 |
| `PlayOneShot` | 앞의 소리를 끊지 않고 겹쳐 재생한다 |

## 비교

| 방법 | 결과 | 추천 상황 |
|---|---|---|
| `Play()` | 처음부터 다시 재생한다 | 배경 음악 |
| `PlayOneShot(clip)` | 겹쳐서 재생한다 | 효과음 |

### 싱글턴을 써도 되는 때

소리, 저장처럼 **게임 전체에 하나뿐이고 여러 장면에서 쓰는 것**에만 쓴다. 플레이어나 적까지 싱글턴으로 만들면 어디서 값이 바뀌는지 찾기 어려워진다.

## 주의할 점

- 코인 게임오브젝트에 Audio Source를 붙이고 바로 `Destroy`하면 소리도 끊긴다. 위처럼 다른 게임오브젝트에서 재생한다.
- 배경 음악은 Audio Source의 **Loop**와 **Play On Awake**를 켠다.
- 파티클은 Hierarchy에서 **Effects > Particle System**으로 만들고 Looping을 끈다.
