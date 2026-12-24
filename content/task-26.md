# 과제 26: 떠오르는 데미지 글자
> 맞은 자리에 숫자가 떠오르며 사라진다.

## 만들 것

스페이스를 누르면 숫자가 위로 떠오르며 0.8초 동안 흐려진다.

## 장면 준비

1. `3D Object > Text - TextMeshPro`를 만든다. **UI가 아닌 것**이다. 글자 크기는 5, 가운데 정렬로 한다.
2. `DamageText.cs`를 붙여 프리팹으로 만들고 장면에서는 지운다.
3. 적에 `DamageTextTask.cs`를 붙이고 프리팹을 연결한다.

## 조건

- [ ] 글자는 조금씩 다른 위치에 나와 겹치지 않는다.
- [ ] 치명타는 노란색이고 더 크다.
- [ ] 끝나면 게임오브젝트가 없어진다.

<details class="answer"><summary>힌트 보기</summary>

- UI와 게임용 TextMeshPro는 모두 `TMP_Text` 변수에 담긴다.
- 색의 `a`만 바꾸려면 색을 변수에 꺼내 고친 뒤 다시 넣는다.

관련 페이지: [23일: 매개변수가 있는 코루틴](fn-23.html), [UI 움직임](ui-effect.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`DamageText.cs`

```csharp file task26
using System.Collections;
using TMPro;
using UnityEngine;

public class DamageText : MonoBehaviour
{
    [SerializeField] private TMP_Text label;
    [SerializeField] private float lifeTime = 0.8f;
    [SerializeField] private float height = 1f;

    public void Show(int damage, bool isCritical)
    {
        label.text = damage.ToString();
        label.color = isCritical ? Color.yellow : Color.white;
        transform.localScale = Vector3.one * (isCritical ? 1.5f : 1f);
        StartCoroutine(Rise());
    }

    private IEnumerator Rise()
    {
        Vector3 start = transform.position;
        Color color = label.color;
        for (float t = 0f; t < lifeTime; t += Time.deltaTime)
        {
            float rate = t / lifeTime;
            transform.position = start + Vector3.up * height * rate;
            color.a = 1f - rate;
            label.color = color;
            yield return null;
        }
        Destroy(gameObject);
    }
}
```

프리팹에서 `label`에 자기 자신의 글자를 연결한다.

`DamageTextTask.cs`

```csharp file task26
using UnityEngine;
using UnityEngine.InputSystem;

public class DamageTextTask : MonoBehaviour
{
    [SerializeField] private DamageText prefab;

    private void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            bool isCritical = Random.value < 0.2f;
            int damage = Random.Range(8, 13);
            ShowDamage(isCritical ? damage * 2 : damage, isCritical);
        }
    }

    private void ShowDamage(int damage, bool isCritical)
    {
        Vector3 offset = new Vector3(Random.Range(-0.4f, 0.4f), 0.5f, 0f);
        DamageText text = Instantiate(prefab, transform.position + offset, Quaternion.identity);
        text.Show(damage, isCritical);
    }
}
```

</details>

## 더 해보기

- 많이 나오는 게임이라면 [오브젝트 풀](object-pool.html)로 바꾼다.
